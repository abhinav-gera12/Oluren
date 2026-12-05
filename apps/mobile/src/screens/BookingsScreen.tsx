import { useCallback, useState } from "react"
import { Text, View } from "react-native"
import { useFocusEffect } from "@react-navigation/native"
import type { NativeStackScreenProps } from "@react-navigation/native-stack"
import {
  acceptBooking,
  declineBooking,
  inrFromPaise,
  listBookings,
  type CareBooking,
} from "../api"
import { AppTabLayout, EmptyState, PrimaryButton, SecondaryButton } from "../components"
import type { AppStackParamList } from "../navigation/types"
import { useSession } from "../session"
import { useTheme } from "../theme"

type Props = NativeStackScreenProps<AppStackParamList, "Bookings">

export function BookingsScreen(_props: Props) {
  const { role, user } = useSession()
  const { styles } = useTheme()
  const [bookings, setBookings] = useState<CareBooking[]>([])
  const [error, setError] = useState("")
  const [busyId, setBusyId] = useState<number | null>(null)

  const professionalId = role === "Provider" ? user?.professionalId : undefined

  const load = useCallback(() => {
    listBookings(professionalId)
      .then((result) => {
        setBookings(result.bookings)
        setError("")
      })
      .catch((reason: unknown) => {
        setBookings([])
        setError(reason instanceof Error ? reason.message : "CareVia could not load bookings.")
      })
  }, [professionalId])

  useFocusEffect(useCallback(() => {
    load()
  }, [load]))

  const answer = async (booking: CareBooking, accept: boolean) => {
    if (!user?.professionalId) return
    setBusyId(booking.id)
    try {
      const next = accept
        ? await acceptBooking(booking.id, user.professionalId)
        : await declineBooking(booking.id, user.professionalId)
      setBookings((current) => current.map((item) => (item.id === next.id ? next : item)))
      setError("")
    } catch (reason: unknown) {
      setError(reason instanceof Error ? reason.message : "CareVia could not update the booking.")
    } finally {
      setBusyId(null)
    }
  }

  const title = role === "Provider" ? "My visits" : role === "Admin" ? "Payments" : "My bookings"
  const intro = role === "Provider"
    ? "Accept a paid visit to confirm it, or decline it to record the refund."
    : role === "Admin"
      ? "Every amount is the customer total stored on the booking."
      : "A visit is confirmed only after the professional accepts."

  return (
    <AppTabLayout title={title} subtitle={intro}>
      {error ? <Text style={styles.danger}>{error}</Text> : null}
      {bookings.length === 0 ? (
        <EmptyState title="Nothing booked yet." body="Bookings from CareVia will show up here." />
      ) : null}
      {bookings.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.cardTitle}>{item.service_name}</Text>
          <Text style={styles.meta}>
            {item.reference} · {item.state} · {item.duration_hours} hours · {item.public_area}
            {item.preferred_on ? ` · ${item.preferred_on}` : ""}
          </Text>
          <Text style={styles.ink}>
            {item.professional_name} · {item.professional_role}
          </Text>
          <Text style={styles.price}>{inrFromPaise(item.customer_pays_paise)}</Text>
          {role === "Provider" && item.state === "PAID" ? (
            <View style={{ flexDirection: "row", gap: 10 }}>
              <View style={{ flex: 1 }}>
                <SecondaryButton
                  label="Decline"
                  disabled={busyId === item.id}
                  onPress={() => void answer(item, false)}
                />
              </View>
              <View style={{ flex: 1 }}>
                <PrimaryButton
                  label={busyId === item.id ? "Saving…" : "Accept"}
                  disabled={busyId === item.id}
                  onPress={() => void answer(item, true)}
                />
              </View>
            </View>
          ) : null}
          {role === "Provider" && item.state === "ACCEPTED" ? (
            <Text style={styles.good}>
              Confirmed. Caregiver receives {inrFromPaise(item.caregiver_receives_paise)}.
            </Text>
          ) : null}
        </View>
      ))}
    </AppTabLayout>
  )
}
