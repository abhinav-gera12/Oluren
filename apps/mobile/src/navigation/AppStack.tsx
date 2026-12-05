import { useState } from "react"
import { View } from "react-native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { BottomNavBar } from "../components"
import { BookScreen } from "../screens/BookScreen"
import { BookingsScreen } from "../screens/BookingsScreen"
import { FindScreen } from "../screens/FindScreen"
import { HomeScreen } from "../screens/HomeScreen"
import { ProfileScreen } from "../screens/ProfileScreen"
import { useSession } from "../session"
import { useTheme } from "../theme"
import { useTabBarContext } from "./TabBarContext"
import type { AppStackParamList } from "./types"

const Stack = createNativeStackNavigator<AppStackParamList>()

const TAB_OPTIONS = {
  headerShown: false,
  animation: "none" as const,
}

const TAB_BAR_HIDDEN: Array<keyof AppStackParamList> = ["Book"]

export function AppStack() {
  const { role } = useSession()
  const { palette } = useTheme()
  const { activeTab, handleTabPress, tabConfig } = useTabBarContext()
  const [routeName, setRouteName] = useState<keyof AppStackParamList>("Home")
  const showTabs = !TAB_BAR_HIDDEN.includes(routeName)

  return (
    <View style={{ flex: 1, backgroundColor: palette.paper }}>
      <Stack.Navigator
        key={role ?? "Customer"}
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: palette.spruce },
          headerTintColor: palette.onTeal,
          headerTitleStyle: { fontWeight: "600", color: palette.onTeal },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: palette.paper },
        }}
        screenListeners={{
          state: (event) => {
            const state = event.data.state
            const route = state?.routes[state.index]
            if (route?.name) setRouteName(route.name as keyof AppStackParamList)
          },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={TAB_OPTIONS} />
        <Stack.Screen name="Find" component={FindScreen} options={TAB_OPTIONS} />
        <Stack.Screen name="Bookings" component={BookingsScreen} options={TAB_OPTIONS} />
        <Stack.Screen name="Profile" component={ProfileScreen} options={TAB_OPTIONS} />
        <Stack.Screen
          name="Book"
          component={BookScreen}
          options={{ headerShown: false, animation: "slide_from_right" }}
        />
      </Stack.Navigator>
      {showTabs ? (
        <BottomNavBar activeTab={activeTab} onTabPress={handleTabPress} tabConfig={tabConfig} />
      ) : null}
    </View>
  )
}
