import { createContext, useContext } from "react"
import type { AppTabKey, TabBarConfig } from "./tabConfig"

export type TabBarContextValue = {
  activeTab: AppTabKey
  handleTabPress: (tab: AppTabKey) => void
  tabConfig: TabBarConfig
}

export const TabBarContext = createContext<TabBarContextValue | null>(null)

export function useTabBarContext() {
  const value = useContext(TabBarContext)
  if (!value) throw new Error("CareVia tab bar context is missing")
  return value
}
