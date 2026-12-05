import { useEffect, useState } from "react"
import { Pressable, Text, TextInput, View } from "react-native"
import type { NativeStackScreenProps } from "@react-navigation/native-stack"
import {
  confirmSandboxPayment,
  createBooking,
  createQuote,
  getCatalogue,
  inrFromPaise,
  listProfessionals,
  serviceTitle,
  type CareQuote,
  type Professional,
} from "../api"
import { PrimaryButton, Receipt, Screen, ScreenHeader, SecondaryButton } from "../components"
import { HOURS } from "../domain"
import type { AppStackParamList } from "../navigation/types"
import { useSession } from "../session"
import { useTheme } from "../theme"

const STEPS = ["Patient", "Care", "Schedule", "Location", "Review"] as const

function visitDateOk(value: string) {
  if (value === "") return true
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const [year, month, day] = value.split("-").map(Number)
  const parsed = new Date(year, month - 1, day)
  return parsed.getFullYear() === year && parsed.getMonth() === month - 1 && parsed.getDate() === day
}

type Props = NativeStackScreenProps<AppStackParamList, "Book">

export function BookScreen({ navigation, route }: Props) {
  const { professionalId } = route.params
  const { user } = useSession()
  const { styles, palette } = useTheme()
  const customerName = user?.displayName ?? "Riya Kapoor"
  const customerId = user?.customerId ?? "riya"
  const [person, setPerson] = useState<Professional | null>(null)
  const [step, setStep] = useState(0)
  const [service, setService] = useState(route.params.serviceCode ?? "")
  const [hours, setHours] = useState<number>(4)
  const [visitDate, setVisitDate] = useState("")
  const [quote, setQuote] = useState<CareQuote | null>(null)
  const [error, setError] = useState("")
  const [paying, setPaying] = useState(false)
  const [paidReference, setPaidReference] = useState("")
  const [paidState, setPaidState] = useState("")

  useEffect(() => {
    getCatalogue()
      .then((catalogue) => Promise.all(catalogue.cities.map((city) => listProfessionals(city.name).catch(() => ({ professionals: [] as Professional[] })))))
      .then((results) => {
        const found = results.flatMap((result) => result.professionals).find((item) => item.id === professionalId) ?? null
        const requested = route.params.serviceCode
        setPerson(found)
        setService(found && requested && found.service_codes.includes(requested) ? requested : found?.service_codes[0] ?? "")
        if (!found) setError("That profile is not in the current city list.")
      })
      .catch((reason: unknown) => {
        setError(reason instanceof Error ? reason.message : "CareVia could not load this profile.")
      })
  }, [professionalId, route.params.serviceCode])

  useEffect(() => {
    if (step !== 4 || !service) return
    let cancelled = false
    setQuote(null)
    setError("")
    createQuote({ professional_id: professionalId, service_code: service, duration_hours: hours })
      .then((next) => {
        if (!cancelled) setQuote(next)
      })
      .catch((reason: unknown) => {
        if (!cancelled) setError(reason instanceof Error ? reason.message : "The price could not be loaded.")
      })
    return () => {
      cancelled = true
    }
  }, [step, professionalId, service, hours])

  const pay = async () => {
    if (!quote) return
    setPaying(true)
    setError("")
    try {
      const opened = await createBooking(quote.id, visitDate || undefined, customerId)
      const paid = await confirmSandboxPayment(opened.id, `mobile-${opened.id}-${Date.now()}`)
      setPaidReference(paid.booking.reference)
      setPaidState(paid.booking.state)
    } catch (reason: unknown) {
      setError(reason instanceof Error ? reason.message : "Payment could not be completed. The visit is not booked.")
    } finally {
      setPaying(false)
    }
  }

  if (paidReference) {
    return (
      <Screen>
        <ScreenHeader title="Payment received" includeSafeArea={false} />
        <Text style={styles.body}>
          {person?.name ?? "The professional"} still has to accept. Reference {paidReference}. Status {paidState}.
        </Text>
        <Text style={styles.meta}>Sandbox payment. The visit is confirmed only after acceptance.</Text>
        <PrimaryButton label="View my bookings" onPress={() => navigation.navigate("Bookings")} />
      </Screen>
    )
  }

  return (
    <Screen>
      <ScreenHeader
        title={STEPS[step]}
        subtitle={`Step ${step + 1} of ${STEPS.length}`}
        onBackPress={() => (step === 0 ? navigation.goBack() : setStep((value) => value - 1))}
      />
      {!person && !error ? <Text style={styles.body}>Loading the CareVia profile…</Text> : null}
      {person ? <Text style={styles.meta}>{person.name} · {person.role}</Text> : null}

      {step === 0 ? (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{customerName}</Text>
          <Text style={styles.body}>Verified customer on this account.</Text>
        </View>
      ) : null}

      {step === 1 && person ? (
        <View style={styles.wrap}>
          {person.service_codes.map((code) => {
            const selected = service === code
            return (
              <Pressable key={code} accessibilityRole="button" accessibilityState={{ selected }} onPress={() => setService(code)} style={[styles.chip, selected && styles.chipOn]}>
                <Text style={[styles.chipText, selected && styles.chipTextOn]}>{serviceTitle(code)}</Text>
              </Pressable>
            )
          })}
        </View>
      ) : null}

      {step === 2 ? (
        <>
          <Text style={styles.body}>The day is stored on the booking. Leave it blank if you have not chosen one. Use YYYY-MM-DD.</Text>
          <TextInput
            value={visitDate}
            onChangeText={setVisitDate}
            style={styles.input}
            accessibilityLabel="Visit date"
            placeholder="2026-12-14"
            placeholderTextColor={palette.inkSoft}
            autoCapitalize="none"
          />
          <View style={styles.wrap}>
            {HOURS.map((value) => {
              const selected = hours === value
              return (
                <Pressable key={value} accessibilityRole="button" accessibilityState={{ selected }} onPress={() => setHours(value)} style={[styles.chip, selected && styles.chipOn]}>
                  <Text style={[styles.chipText, selected && styles.chipTextOn]}>{value} hours</Text>
                </Pressable>
              )
            })}
          </View>
        </>
      ) : null}

      {step === 3 ? (
        <Text style={styles.body}>The visit is in {person?.public_area ?? "the professional’s listed area"}. A street address is not stored on the booking.</Text>
      ) : null}

      {step === 4 ? (
        <>
          <Text style={styles.body}>First 5 km of travel is included. Then ₹20 for each extra kilometre. CareVia’s 15% comes from the caregiver payout.</Text>
          <Text style={styles.meta}>{visitDate ? `Visit date ${visitDate}` : "No visit date chosen"} · {person?.public_area}</Text>
          {quote ? (
            <Receipt
              serviceFeePaise={quote.service_fee_paise}
              travelFeePaise={quote.travel_fee_paise}
              customerPaysPaise={quote.customer_pays_paise}
            />
          ) : (
            <Text style={styles.body}>{error || "Loading the CareVia quote…"}</Text>
          )}
        </>
      ) : null}

      {error && step !== 4 ? <Text style={styles.danger}>{error}</Text> : null}

      <View style={{ flexDirection: "row", gap: 10 }}>
        <View style={{ flex: 1 }}>
          <SecondaryButton label={step === 0 ? "Back" : "Back"} onPress={() => (step === 0 ? navigation.goBack() : setStep((value) => value - 1))} />
        </View>
        <View style={{ flex: 1 }}>
          {step < 4 ? (
            <PrimaryButton label="Continue" disabled={(step === 1 && !service) || (step === 2 && !visitDateOk(visitDate))} onPress={() => setStep((value) => value + 1)} />
          ) : (
            <PrimaryButton
              label={paying ? "Storing…" : quote ? `Pay ${inrFromPaise(quote.customer_pays_paise)}` : "Pay in sandbox"}
              disabled={!quote || paying}
              onPress={() => void pay()}
            />
          )}
        </View>
      </View>
    </Screen>
  )
}
