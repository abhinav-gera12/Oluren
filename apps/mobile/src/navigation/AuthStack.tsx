import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { ChooseRoleScreen } from "../screens/auth/ChooseRoleScreen"
import { LoginScreen } from "../screens/auth/LoginScreen"
import { VerifyOtpScreen } from "../screens/auth/VerifyOtpScreen"
import { useTheme } from "../theme"
import type { AuthStackParamList } from "./types"

const Stack = createNativeStackNavigator<AuthStackParamList>()

export function AuthStack() {
  const { palette } = useTheme()
  return (
    <Stack.Navigator
      initialRouteName="ChooseRole"
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: palette.paper },
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen name="ChooseRole" component={ChooseRoleScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="VerifyOtp" component={VerifyOtpScreen} />
    </Stack.Navigator>
  )
}
