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
import { AppTabLayout, EmptyState, PrimaryButton } from "../components"
import type { AppStackParamList } from "../navigation/types"
import { useSession } from "../session"
import { useTheme } from "../theme"

type Props = NativeStackScreenProps<AppStackParamList, "Find">

export function FindScreen({ navigation }: Props) {
  const { role } = useSession()
  const { styles } = useTheme()
  const [cities, setCities] = useState(["Chandigarh", "Mohali", "Panchkula"])
  const [city, setCity] = useState("Chandigarh")
  const [service, setService] = useState("All services")
  const [services, setServices] = useState<{ code: string; name: string }[]>([])
  const [people, setPeople] = useState<Professional[]>([])
  const [error, setError] = useState("")

  useEffect(() => {
    if (role !== "Customer") return
    getCatalogue()
      .then((catalogue) => {
        setCities(catalogue.cities.map((item) => item.name))
        setServices(catalogue.services)
      })
      .catch(() => setCities(["Chandigarh", "Mohali", "Panchkula"]))
  }, [role])

  useEffect(() => {
    if (role !== "Customer") return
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
  }, [city, service, services, role])

  if (role !== "Customer") {
    return (
      <AppTabLayout title="Find care" subtitle="Customers browse approved professionals here.">
        <EmptyState
          title="Find care is for customers"
          body="Log out from Profile and sign in as a customer to browse professionals."
        />
        <PrimaryButton label="Go home" onPress={() => navigation.navigate("Home")} />
      </AppTabLayout>
    )
  }

  return (
    <AppTabLayout
      title="Find care"
      subtitle="Approved professionals in the Tricity. Travel is added when CareVia quotes the visit."
    >
      <View style={{ gap: 14 }}>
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

        <Text style={styles.meta}>
          {people.length} {people.length === 1 ? "professional" : "professionals"} in {city}
        </Text>
        {error ? <Text style={styles.danger}>{error}</Text> : null}
      </View>

      {people.length === 0 ? (
        <EmptyState
          title={`No approved professional is listed in ${city}.`}
          body="CareVia only shows profiles it has approved."
        />
      ) : (
        people.map((person) => (
          <View key={person.id} style={styles.card}>
            <Text style={styles.cardTitle}>{person.name}</Text>
            <Text style={styles.meta}>
              {person.role} · {person.public_area} · {person.road_distance_km} km · {person.years} years
            </Text>
            <Text style={styles.price}>{inrFromPaise(person.hourly_rate_paise)} / hour</Text>
            <Text style={styles.body}>{person.service_codes.map(serviceTitle).join(", ")}</Text>
            <PrimaryButton
              label="Book"
              onPress={() => {
                const code = services.find((item) => item.name === service)?.code
                navigation.navigate("Book", {
                  professionalId: person.id,
                  serviceCode: code && person.service_codes.includes(code) ? code : undefined,
                })
              }}
            />
          </View>
        ))
      )}
    </AppTabLayout>
  )
}
