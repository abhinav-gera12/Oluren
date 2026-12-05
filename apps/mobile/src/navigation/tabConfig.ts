import type { ComponentProps } from "react"
import { Ionicons } from "@expo/vector-icons"
import type { CareRole } from "../session"
import type { AppStackParamList } from "./types"

export type AppTabKey = "home" | "find" | "bookings" | "profile"
export type AppTabRoute = keyof Pick<AppStackParamList, "Home" | "Find" | "Bookings" | "Profile">
export type TabIconName = ComponentProps<typeof Ionicons>["name"]

export type TabBarConfig = {
  defaultTab: AppTabKey
  tabOrder: AppTabKey[]
  tabLabels: Record<AppTabKey, string>
  tabIcons: Record<AppTabKey, { active: TabIconName; inactive: TabIconName }>
  tabToRoute: Record<AppTabKey, AppTabRoute>
  routeToTab: Partial<Record<keyof AppStackParamList, AppTabKey>>
}

const TAB_ICONS: TabBarConfig["tabIcons"] = {
  home: { active: "home", inactive: "home-outline" },
  find: { active: "search", inactive: "search-outline" },
  bookings: { active: "calendar", inactive: "calendar-outline" },
  profile: { active: "person", inactive: "person-outline" },
}

const BASE_ROUTE_MAP: TabBarConfig["tabToRoute"] = {
  home: "Home",
  find: "Find",
  bookings: "Bookings",
  profile: "Profile",
}

const CUSTOMER_CONFIG: TabBarConfig = {
  defaultTab: "home",
  tabOrder: ["home", "find", "bookings", "profile"],
  tabLabels: {
    home: "Home",
    find: "Find care",
    bookings: "Bookings",
    profile: "Profile",
  },
  tabIcons: TAB_ICONS,
  tabToRoute: BASE_ROUTE_MAP,
  routeToTab: {
    Home: "home",
    Find: "find",
    Bookings: "bookings",
    Profile: "profile",
  },
}

const PROVIDER_CONFIG: TabBarConfig = {
  defaultTab: "home",
  tabOrder: ["home", "bookings", "profile"],
  tabLabels: {
    home: "Home",
    find: "Find care",
    bookings: "Visits",
    profile: "Profile",
  },
  tabIcons: TAB_ICONS,
  tabToRoute: BASE_ROUTE_MAP,
  routeToTab: {
    Home: "home",
    Bookings: "bookings",
    Profile: "profile",
  },
}

const ADMIN_CONFIG: TabBarConfig = {
  defaultTab: "home",
  tabOrder: ["home", "bookings", "profile"],
  tabLabels: {
    home: "Home",
    find: "Find care",
    bookings: "Payments",
    profile: "Profile",
  },
  tabIcons: TAB_ICONS,
  tabToRoute: BASE_ROUTE_MAP,
  routeToTab: {
    Home: "home",
    Bookings: "bookings",
    Profile: "profile",
  },
}

export function getTabBarConfig(role: CareRole | null | undefined): TabBarConfig {
  if (role === "Provider") return PROVIDER_CONFIG
  if (role === "Admin") return ADMIN_CONFIG
  return CUSTOMER_CONFIG
}

export function getInitialAppRoute(role: CareRole | null | undefined): AppTabRoute {
  const config = getTabBarConfig(role)
  return config.tabToRoute[config.defaultTab]
}
