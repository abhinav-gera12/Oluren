import { useCallback, useEffect, useMemo, useState } from "react"
import { ActivityIndicator, View } from "react-native"
import {
  DefaultTheme,
  NavigationContainer,
  createNavigationContainerRef,
} from "@react-navigation/native"
import { useSession } from "../session"
import { useTheme } from "../theme"
import { AppStack } from "./AppStack"
import { AuthStack } from "./AuthStack"
import { TabBarContext } from "./TabBarContext"
import {
  getInitialAppRoute,
  getTabBarConfig,
  type AppTabKey,
  type AppTabRoute,
} from "./tabConfig"
import type { AppStackParamList } from "./types"

const appNavigationRef = createNavigationContainerRef<AppStackParamList>()

export function RootNavigator() {
  const { ready, isAuthenticated, role } = useSession()
  const { palette } = useTheme()
  const tabConfig = useMemo(() => getTabBarConfig(role), [role])
  const [activeTab, setActiveTab] = useState<AppTabKey>(tabConfig.defaultTab)

  useEffect(() => {
    if (isAuthenticated) setActiveTab(tabConfig.defaultTab)
  }, [isAuthenticated, tabConfig.defaultTab, role])

  const handleTabPress = useCallback(
    (tab: AppTabKey) => {
      const route = tabConfig.tabToRoute[tab] as AppTabRoute
      setActiveTab(tab)
      if (appNavigationRef.isReady()) {
        appNavigationRef.navigate(route)
      }
    },
    [tabConfig],
  )

  const navigationTheme = useMemo(
    () => ({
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
    }),
    [palette],
  )

  if (!ready) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: palette.paper }}>
        <ActivityIndicator color={palette.spruce} />
      </View>
    )
  }

  return (
    <TabBarContext.Provider value={{ activeTab, handleTabPress, tabConfig }}>
      <NavigationContainer
        key={isAuthenticated ? `app-${role}` : "auth"}
        ref={isAuthenticated ? appNavigationRef : undefined}
        theme={navigationTheme}
        onStateChange={(state) => {
          if (!state || !isAuthenticated) return
          const route = state.routes[state.index]
          const mapped = tabConfig.routeToTab[route.name as keyof AppStackParamList]
          if (mapped) setActiveTab(mapped)
        }}
      >
        {isAuthenticated ? <AppStack /> : <AuthStack />}
      </NavigationContainer>
    </TabBarContext.Provider>
  )
}

export function initialAuthenticatedRoute(role: Parameters<typeof getInitialAppRoute>[0]) {
  return getInitialAppRoute(role)
}
