import type { ReactNode } from "react"
import { Pressable, StyleSheet, Text, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { Spacing, serif, useTheme } from "../../theme"
import { BackButton } from "./BackButton"

export function ScreenHeader({
  title,
  subtitle,
  onBackPress,
  actionLabel,
  onActionPress,
  includeSafeArea = false,
  children,
}: {
  title: string
  subtitle?: string
  onBackPress?: () => void
  actionLabel?: string
  onActionPress?: () => void
  /** Use when the parent Screen does not already pad the top safe area. */
  includeSafeArea?: boolean
  children?: ReactNode
}) {
  const insets = useSafeAreaInsets()
  const { styles, palette } = useTheme()

  return (
    <View
      style={[
        headerStyles.wrap,
        includeSafeArea && { paddingTop: insets.top + Spacing.sm },
      ]}
    >
      <View style={headerStyles.row}>
        {onBackPress ? <BackButton onPress={onBackPress} /> : null}
        <View style={headerStyles.textColumn}>
          <Text style={styles.pageTitle} accessibilityRole="header">
            {title}
          </Text>
          {subtitle ? <Text style={styles.pageSubtitle}>{subtitle}</Text> : null}
        </View>
        {actionLabel && onActionPress ? (
          <Pressable accessibilityRole="button" hitSlop={8} onPress={onActionPress}>
            <Text style={[styles.meta, { color: palette.spruce, fontWeight: "600" }]}>
              {actionLabel}
            </Text>
          </Pressable>
        ) : null}
      </View>
      {children}
    </View>
  )
}

export function BrandHeader({
  children,
  pronounce,
}: {
  children?: ReactNode
  pronounce?: string
}) {
  const { styles } = useTheme()
  return (
    <View style={headerStyles.brandBlock}>
      <Text style={styles.wordmark} accessibilityRole="header">
        CareVia
      </Text>
      {pronounce ? <Text style={styles.pronounce}>{pronounce}</Text> : null}
      {children}
    </View>
  )
}

const headerStyles = StyleSheet.create({
  wrap: {
    gap: Spacing.lg,
    marginBottom: Spacing.xs,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  textColumn: {
    flex: 1,
    gap: Spacing.xs,
    minWidth: 0,
    justifyContent: "center",
  },
  brandBlock: {
    gap: Spacing.sm,
  },
  brandWordmark: {
    fontFamily: serif,
  },
})
