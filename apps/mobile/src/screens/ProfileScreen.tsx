import { Alert, Platform, Text, View } from "react-native"
import type { NativeStackScreenProps } from "@react-navigation/native-stack"
import {
  AccountSettingsMenu,
  AppTabLayout,
  LogoutButton,
  ProfileSummaryCard,
  type SettingsMenuItem,
} from "../components"
import type { AppStackParamList } from "../navigation/types"
import { ROLE_LABEL, useSession } from "../session"
import { useTheme } from "../theme"

type Props = NativeStackScreenProps<AppStackParamList, "Profile">

export function ProfileScreen(_props: Props) {
  const { user, role, signOut } = useSession()
  const { styles, mode, toggleMode } = useTheme()

  if (!user || !role) {
    return (
      <AppTabLayout title="Account" subtitle="Sign in to see your profile.">
        <Text style={styles.body}>Sign in to see your profile.</Text>
      </AppTabLayout>
    )
  }

  const items: SettingsMenuItem[] = [
    {
      id: "appearance",
      label: mode === "dark" ? "Switch to light mode" : "Switch to dark mode",
      icon: mode === "dark" ? "sunny-outline" : "moon-outline",
    },
    {
      id: "role",
      label: `Signed in as ${ROLE_LABEL[role]}`,
      icon: "shield-checkmark-outline",
    },
    {
      id: "help",
      label: "About this demo",
      icon: "information-circle-outline",
    },
  ]

  const onItemPress = (item: SettingsMenuItem) => {
    if (item.id === "appearance") {
      toggleMode()
      return
    }
    if (item.id === "role" || item.id === "help") {
      Alert.alert(
        item.id === "help" ? "CareVia demo" : "Demo account",
        item.id === "help"
          ? "Quotes, bookings, and money come from the CareVia API. Sign in uses mock OTP for seeded accounts."
          : `${user.displayName} is a seeded CareVia account. Log out and choose another role to switch.`,
      )
    }
  }

  return (
    <AppTabLayout title="Account" subtitle="Profile and settings for this demo session.">
      <ProfileSummaryCard
        displayName={user.displayName}
        subtitle={user.subtitle}
        role={role}
      />

      <View style={styles.card}>
        <Text style={styles.section}>Account</Text>
        <Text style={styles.ink}>ID · {user.id}</Text>
        {user.customerId ? <Text style={styles.meta}>Customer id used for bookings: {user.customerId}</Text> : null}
        {user.professionalId ? (
          <Text style={styles.meta}>Professional id used for visits: {user.professionalId}</Text>
        ) : null}
        {role === "Admin" ? (
          <Text style={styles.meta}>Operations view. Customer totals come from stored bookings.</Text>
        ) : null}
      </View>

      <AccountSettingsMenu sectionLabel="Settings" items={items} onItemPress={onItemPress} />
      <LogoutButton
        onPress={() => {
          if (Platform.OS === "web") {
            if (typeof window !== "undefined" && window.confirm("Log out and return to the role picker?")) {
              void signOut()
            }
            return
          }
          Alert.alert("Log out?", "You will return to the role picker.", [
            { text: "Cancel", style: "cancel" },
            { text: "Log out", style: "destructive", onPress: () => void signOut() },
          ])
        }}
      />
    </AppTabLayout>
  )
}
