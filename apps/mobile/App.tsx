import { SafeAreaProvider } from "react-native-safe-area-context"
import { Platform } from "react-native"
import { RootNavigator } from "./src/navigation"
import { QrJoin } from "./src/screens/QrJoin"
import { SessionProvider } from "./src/session"
import { ThemeProvider } from "./src/theme"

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
          <RootNavigator />
        </SessionProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  )
}
