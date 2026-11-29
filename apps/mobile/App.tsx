import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { colors } from "./src/domain";
import type { RootStackParamList } from "./src/navigation";
import { BookScreen } from "./src/screens/BookScreen";
import { HomeScreen } from "./src/screens/HomeScreen";
import { KycScreen } from "./src/screens/KycScreen";
import { QuoteScreen } from "./src/screens/QuoteScreen";
import { VisitScreen } from "./src/screens/VisitScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.paper,
    card: colors.spruce,
    text: colors.foam,
    border: colors.line,
    primary: colors.foam,
    notification: colors.clay,
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer theme={navigationTheme}>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerStyle: { backgroundColor: colors.spruce },
            headerTintColor: colors.foam,
            headerTitleStyle: { fontWeight: "600", color: colors.foam },
            headerShadowVisible: false,
            contentStyle: { backgroundColor: colors.paper },
          }}
        >
          <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Book" component={BookScreen} options={{ title: "Book" }} />
          <Stack.Screen name="Quote" component={QuoteScreen} options={{ title: "Quote" }} />
          <Stack.Screen name="Kyc" component={KycScreen} options={{ title: "KYC" }} />
          <Stack.Screen name="Visit" component={VisitScreen} options={{ title: "Visit" }} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
