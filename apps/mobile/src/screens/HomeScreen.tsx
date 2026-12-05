import { useCallback, useEffect, useState } from "react"
import { Text, View } from "react-native"
import { useFocusEffect } from "@react-navigation/native"
import type { NativeStackScreenProps } from "@react-navigation/native-stack"
import {
  getCatalogue,
  inrFromPaise,
  listBookings,
  listProfessionals,
  type CareBooking,
  type Professional,
} from "../api"
import { AppTabLayout, EmptyState, PrimaryButton, SecondaryButton } from "../components"
import type { AppStackParamList } from "../navigation/types"
import { useSession } from "../session"
import { useTheme } from "../theme"

type Props = NativeStackScreenProps<AppStackParamList, "Home">

export function HomeScreen({ navigation }: Props) {
  const { role, user } = useSession()

  if (role === "Provider") {
    return <ProviderHome navigation={navigation} professionalId={user?.professionalId} name={user?.displayName} />
  }
  if (role === "Admin") {
    return <AdminHome navigation={navigation} name={user?.displayName} />
  }
  return <CustomerHome navigation={navigation} name={user?.displayName} />
}

function CustomerHome({
  navigation,
  name,
}: {
  navigation: Props["navigation"]
  name?: string
}) {
  const { styles } = useTheme()
  const [city] = useState("Chandigarh")
  const [people, setPeople] = useState<Professional[]>([])
  const [bookings, setBookings] = useState<CareBooking[]>([])

  useEffect(() => {
    listProfessionals(city)
      .then((result) => setPeople(result.professionals))
      .catch(() => setPeople([]))
  }, [city])

  useFocusEffect(useCallback(() => {
    listBookings()
      .then((result) => setBookings(result.bookings))
      .catch(() => setBookings([]))
  }, []))

  const latest = bookings[0]
  const firstName = name?.split(" ")[0]

  return (
    <AppTabLayout
      title={firstName ? `${firstName}’s care` : "Home"}
      subtitle="Trusted care for your loved ones, right at home."
    >
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Nearby professionals</Text>
        <Text style={styles.body}>
          {people.length} approved professional{people.length === 1 ? "" : "s"} in {city}. Travel’s first 5 km are included.
        </Text>
      </View>

      {latest ? (
        <View style={styles.card}>
          <Text style={styles.section}>Latest booking</Text>
          <Text style={styles.cardTitle}>{latest.service_name}</Text>
          <Text style={styles.meta}>
            {latest.reference} · {latest.state} · {latest.professional_name}
          </Text>
          <Text style={styles.price}>{inrFromPaise(latest.customer_pays_paise)}</Text>
        </View>
      ) : (
        <EmptyState
          title="No booking is on file yet"
          body="A visit is confirmed only after payment and professional acceptance."
        />
      )}

      <PrimaryButton label="Find care" onPress={() => navigation.navigate("Find")} />
      <SecondaryButton label="My bookings" onPress={() => navigation.navigate("Bookings")} />
    </AppTabLayout>
  )
}

function ProviderHome({
  navigation,
  professionalId,
  name,
}: {
  navigation: Props["navigation"]
  professionalId?: string
  name?: string
}) {
  const { styles } = useTheme()
  const [bookings, setBookings] = useState<CareBooking[]>([])

  useFocusEffect(useCallback(() => {
    listBookings(professionalId)
      .then((result) => setBookings(result.bookings))
      .catch(() => setBookings([]))
  }, [professionalId]))

  const paid = bookings.filter((item) => item.state === "PAID")
  const accepted = bookings.filter((item) => item.state === "ACCEPTED")
  const payout = accepted.reduce((sum, item) => sum + item.caregiver_receives_paise, 0)
  const firstName = name?.split(" ")[0]

  return (
    <AppTabLayout
      title={firstName ? `${firstName}’s day` : "Provider home"}
      subtitle="Paid visits wait for your answer."
    >
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{paid.length} paid request{paid.length === 1 ? "" : "s"}</Text>
        <Text style={styles.body}>Waiting for your answer. Accepting confirms the visit.</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{accepted.length} accepted</Text>
        <Text style={styles.meta}>Payout on accepted: {inrFromPaise(payout)}</Text>
        <Text style={styles.body}>Amounts come from CareVia. Commission is already taken from the caregiver payout.</Text>
      </View>
      {paid[0] ? (
        <View style={styles.card}>
          <Text style={styles.section}>Needs an answer</Text>
          <Text style={styles.cardTitle}>{paid[0].service_name}</Text>
          <Text style={styles.meta}>
            {paid[0].reference} · {paid[0].duration_hours} hours · {paid[0].public_area}
          </Text>
        </View>
      ) : null}
      <PrimaryButton label="Open visits" onPress={() => navigation.navigate("Bookings")} />
    </AppTabLayout>
  )
}

function AdminHome({
  navigation,
  name,
}: {
  navigation: Props["navigation"]
  name?: string
}) {
  const { styles } = useTheme()
  const [bookings, setBookings] = useState<CareBooking[]>([])
  const [professionalCount, setProfessionalCount] = useState(0)

  useEffect(() => {
    getCatalogue()
      .then((catalogue) =>
        Promise.all(
          catalogue.cities.map((city) =>
            listProfessionals(city.name).catch(() => ({ professionals: [] as Professional[] })),
          ),
        ),
      )
      .then((results) => {
        const ids = new Set(results.flatMap((result) => result.professionals.map((person) => person.id)))
        setProfessionalCount(ids.size)
      })
      .catch(() => setProfessionalCount(0))
  }, [])

  useFocusEffect(useCallback(() => {
    listBookings()
      .then((result) => setBookings(result.bookings))
      .catch(() => setBookings([]))
  }, []))

  const total = bookings.reduce((sum, item) => sum + item.customer_pays_paise, 0)

  return (
    <AppTabLayout
      title={name ? `${name}’s console` : "Operations"}
      subtitle="Marketplace bookings and approved professionals."
    >
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{bookings.length} booking{bookings.length === 1 ? "" : "s"} on file</Text>
        <Text style={styles.meta}>Customer totals stored: {inrFromPaise(total)}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{professionalCount} approved professional{professionalCount === 1 ? "" : "s"}</Text>
        <Text style={styles.body}>CareVia only lists profiles it has approved in Chandigarh, Mohali, and Panchkula.</Text>
      </View>
      <PrimaryButton label="View payments" onPress={() => navigation.navigate("Bookings")} />
    </AppTabLayout>
  )
}
