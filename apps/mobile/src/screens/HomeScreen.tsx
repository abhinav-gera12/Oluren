import { useEffect, useState } from "react"
import { Pressable, Text, View } from "react-native"
import type { NativeStackScreenProps } from "@react-navigation/native-stack"
import {
  getCatalogue,
  inrFromPaise,
  listProfessionals,
  serviceTitle,
  type Professional,
} from "../api"
import { BRAND } from "../domain"
import type { RootStackParamList } from "../navigation"
import { useSession, type CareRole } from "../session"
import { useTheme } from "../theme"
import { PrimaryButton, Screen, SecondaryButton } from "../components/ui"

const ROLES: CareRole[] = ["Customer", "Provider", "Admin"]
const ROLE_LABEL: Record<CareRole, string> = {
  Customer: "Customer",
  Provider: "Healthcare professional",
  Admin: "Platform admin",
}

type Props = NativeStackScreenProps<RootStackParamList, "Home">

export function HomeScreen({ navigation }: Props) {
  const { role, setRole } = useSession()
  const { styles, mode, toggleMode } = useTheme()
  const [cities, setCities] = useState(["Chandigarh", "Mohali", "Panchkula"])
  const [city, setCity] = useState("Chandigarh")
  const [service, setService] = useState("All services")
  const [services, setServices] = useState<{ code: string; name: string }[]>([])
  const [people, setPeople] = useState<Professional[]>([])
  const [error, setError] = useState("")

  useEffect(() => {
    getCatalogue()
      .then((catalogue) => {
        setCities(catalogue.cities.map((item) => item.name))
        setServices(catalogue.services)
      })
      .catch(() => setCities(["Chandigarh", "Mohali", "Panchkula"]))
  }, [])

  useEffect(() => {
    const code = services.find((item) => item.name === service)?.code
    listProfessionals(city, service === "All services" ? undefined : code)
      .then((result) => {
        setPeople(result.professionals)
        setError("")
      })
      .catch((reason: unknown) => {
        setPeople([])
        setError(reason instanceof Error ? reason.message : "CareVia could not load professionals.")
      })
  }, [city, service, services])

  return (
    <Screen>
      <Pressable accessibilityRole="button" onPress={toggleMode} style={styles.chip}><Text style={styles.chipText}>{mode === "dark" ? "Light mode" : "Dark mode"}</Text></Pressable>
      <Text style={styles.wordmark} accessibilityRole="header">{BRAND.name}</Text>
      <Text style={styles.tagline}>{BRAND.line}</Text>
      <Text style={styles.section}>Workspace</Text>
      <View style={styles.wrap}>
        {ROLES.map((item) => {
          const selected = role === item
          return (
            <Pressable
              key={item}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => setRole(item)}
              style={[styles.chip, selected && styles.chipOn]}
            >
              <Text style={[styles.chipText, selected && styles.chipTextOn]}>{ROLE_LABEL[item]}</Text>
            </Pressable>
          )
        })}
      </View>

      {role === "Customer" ? (
        <>
          <Text style={styles.section}>Where</Text>
          <View style={styles.wrap}>
            {cities.map((name) => {
              const selected = city === name
              return (
                <Pressable
                  key={name}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  onPress={() => setCity(name)}
                  style={[styles.chip, selected && styles.chipOn]}
                >
                  <Text style={[styles.chipText, selected && styles.chipTextOn]}>{name}</Text>
                </Pressable>
              )
            })}
          </View>
          <Text style={styles.section}>Care</Text>
          <View style={styles.wrap}>
            {["All services", ...services.map((item) => item.name)].map((name) => {
              const selected = service === name
              return (
                <Pressable
                  key={name}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  onPress={() => setService(name)}
                  style={[styles.chip, selected && styles.chipOn]}
                >
                  <Text style={[styles.chipText, selected && styles.chipTextOn]}>{name}</Text>
                </Pressable>
              )
            })}
          </View>
          <Text style={styles.meta}>{people.length} {people.length === 1 ? "professional" : "professionals"} in {city}</Text>
          {error ? <Text style={styles.danger}>{error}</Text> : null}
          {people.length === 0 ? (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>No approved professional is listed in {city}.</Text>
              <Text style={styles.body}>CareVia only shows profiles it has approved.</Text>
            </View>
          ) : people.map((person) => (
            <View key={person.id} style={styles.card}>
              <Text style={styles.cardTitle}>{person.name}</Text>
              <Text style={styles.meta}>{person.role} · {person.public_area} · {person.road_distance_km} km · {person.years} years</Text>
              <Text style={styles.price}>{inrFromPaise(person.hourly_rate_paise)} / hour</Text>
              <Text style={styles.body}>{person.service_codes.map(serviceTitle).join(", ")}</Text>
              <Text style={styles.meta}>Travel is added when CareVia quotes the visit.</Text>
              <PrimaryButton label="Book" onPress={() => {
                const code = services.find((item) => item.name === service)?.code
                navigation.navigate("Book", {
                  professionalId: person.id,
                  serviceCode: code && person.service_codes.includes(code) ? code : undefined,
                })
              }} />
            </View>
          ))}
        </>
      ) : (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{role === "Provider" ? "Simran’s requests" : "Marketplace bookings"}</Text>
          <Text style={styles.body}>
            {role === "Provider"
              ? "Paid visits wait for Simran to accept. Declining records the refund."
              : "Amounts on this list are the customer totals CareVia stored."}
          </Text>
        </View>
      )}

      <SecondaryButton label={role === "Provider" ? "My visits" : "My bookings"} onPress={() => navigation.navigate("Bookings")} />
    </Screen>
  )
}
