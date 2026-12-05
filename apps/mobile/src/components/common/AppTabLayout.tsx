import type { ReactNode } from "react"
import { ScrollView, StyleSheet, Text, View } from "react-native"
import { StatusBar } from "expo-status-bar"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { Spacing, serif, useTheme } from "../../theme"
import { useBottomNavBarInset } from "./BottomNavBar"

export function AppTabLayout({
  title,
  subtitle,
  children,
  showBrand = true,
}: {
  title: string
  subtitle?: string
  children: ReactNode
  showBrand?: boolean
}) {
  const insets = useSafeAreaInsets()
  const bottomPad = useBottomNavBarInset(Spacing.xxl)
  const { styles, palette, mode } = useTheme()

  return (
    <ScrollView
      bounces={false}
      showsVerticalScrollIndicator={false}
      style={[layout.screen, { backgroundColor: palette.paper }]}
      contentContainerStyle={[
        layout.content,
        {
          paddingTop: insets.top + Spacing.lg,
          paddingBottom: bottomPad,
        },
      ]}
    >
      <StatusBar style={mode === "dark" ? "light" : "dark"} />
      <View style={layout.headerRow}>
        {showBrand ? (
          <Text
            style={[styles.wordmark, layout.brandMark, { color: palette.wordmark }]}
            accessibilityRole="header"
          >
            CareVia
          </Text>
        ) : null}
        <View style={layout.textColumn}>
          <Text style={styles.pageTitle} accessibilityRole="header">
            {title}
          </Text>
          {subtitle ? <Text style={styles.pageSubtitle}>{subtitle}</Text> : null}
        </View>
      </View>
      {children}
    </ScrollView>
  )
}

const layout = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.xxl,
    gap: Spacing.xxl,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  brandMark: {
    fontFamily: serif,
    fontSize: 22,
    lineHeight: 28,
    marginRight: 0,
  },
  textColumn: {
    flex: 1,
    gap: Spacing.xs,
    minWidth: 0,
  },
})
