import { Pressable, StyleSheet } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { IconSize, Spacing, useTheme } from "../../theme"

export function BackButton({
  onPress,
  accessibilityLabel = "Go back",
}: {
  onPress?: () => void
  accessibilityLabel?: string
}) {
  const { palette } = useTheme()
  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      hitSlop={8}
      onPress={onPress}
      style={styles.button}
    >
      <Ionicons name="arrow-back" size={IconSize.md} color={palette.ink} />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    width: Spacing.control - 16,
    height: Spacing.control - 16,
    alignItems: "center",
    justifyContent: "center",
  },
})
