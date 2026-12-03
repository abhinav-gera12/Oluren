import { useMemo } from "react"
import { NavigationContainer, DefaultTheme } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { SafeAreaProvider } from "react-native-safe-area-context"
import type { RootStackParamList } from "./src/navigation"
import { Platform } from "react-native"
import { BookScreen } from "./src/screens/BookScreen"
import { QrJoin } from "./src/screens/QrJoin"
import { BookingsScreen } from "./src/screens/BookingsScreen"
import { HomeScreen } from "./src/screens/HomeScreen"
import { SessionProvider } from "./src/session"
import { ThemeProvider, useTheme } from "./src/theme"

const Stack = createNativeStackNavigator<RootStackParamList>()

function CareViaApp() {
  const { palette } = useTheme()
  const navigationTheme = useMemo(() => ({
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: palette.paper,
      card: palette.spruce,
      text: palette.onTeal,
      border: palette.line,
      primary: palette.onTeal,
      notification: palette.spruce,
    },
  }), [palette])

  return (
        <NavigationContainer theme={navigationTheme}>
          <Stack.Navigator
            initialRouteName="Home"
            screenOptions={{
              headerStyle: { backgroundColor: palette.spruce },
              headerTintColor: palette.onTeal,
              headerTitleStyle: { fontWeight: "600", color: palette.onTeal },
              headerShadowVisible: false,
              contentStyle: { backgroundColor: palette.paper },
            }}
          >
            <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Book" component={BookScreen} options={{ title: "Book trusted care" }} />
            <Stack.Screen name="Bookings" component={BookingsScreen} options={{ title: "CareVia" }} />
          </Stack.Navigator>
        </NavigationContainer>
  )
}

function isJoinPath() {
  return Platform.OS === "web" && window.location.pathname.replace(/\/$/, "") === "/qrcode"
}

export default function App() {
  if (isJoinPath()) {
    return (
      <SafeAreaProvider>
        <QrJoin />
      </SafeAreaProvider>
    )
  }
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <SessionProvider>
          <CareViaApp />
        </SessionProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  )
}
