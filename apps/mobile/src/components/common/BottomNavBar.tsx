import { Pressable, StyleSheet, Text, View } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import type { AppTabKey, TabBarConfig } from "../../navigation/tabConfig"
import { FontSize, Spacing, useTheme } from "../../theme"

export function BottomNavBar({
  activeTab,
  onTabPress,
  tabConfig,
}: {
  activeTab: AppTabKey
  onTabPress: (tab: AppTabKey) => void
  tabConfig: TabBarConfig
}) {
  const insets = useSafeAreaInsets()
  const { palette } = useTheme()

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: palette.foam,
          borderTopColor: palette.line,
          paddingBottom: Math.max(insets.bottom, Spacing.sm),
        },
      ]}
    >
      <View style={styles.row}>
        {tabConfig.tabOrder.map((tab) => {
          const selected = tab === activeTab
          const icons = tabConfig.tabIcons[tab]
          return (
            <Pressable
              key={tab}
              accessibilityRole="button"
              accessibilityLabel={tabConfig.tabLabels[tab]}
              accessibilityState={{ selected }}
              onPress={() => onTabPress(tab)}
              style={styles.tab}
            >
              <Ionicons
                name={selected ? icons.active : icons.inactive}
                size={22}
                color={selected ? palette.spruce : palette.inkSoft}
              />
              <Text
                numberOfLines={1}
                style={[
                  styles.label,
                  { color: selected ? palette.spruce : palette.inkSoft },
                  selected && styles.labelActive,
                ]}
              >
                {tabConfig.tabLabels[tab]}
              </Text>
            </Pressable>
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: Spacing.md,
    paddingHorizontal: Spacing.sm,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  tab: {
    flex: 1,
    minWidth: 0,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xs,
    paddingVertical: Spacing.xs,
  },
  label: {
    fontSize: FontSize.xs,
    letterSpacing: 0.1,
    textAlign: "center",
  },
  labelActive: {
    fontWeight: "600",
  },
})

/** Tab bar is a sibling below content — only light breathing room is needed. */
export function useBottomNavBarInset(extraSpacing: number = Spacing.lg) {
  return extraSpacing
}
