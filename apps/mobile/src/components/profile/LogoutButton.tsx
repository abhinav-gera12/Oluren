import { Pressable, Text } from "react-native"
import { useTheme } from "../../theme"

export function LogoutButton({
  label = "Log out",
  onPress,
}: {
  label?: string
  onPress: () => void
}) {
  const { styles, palette } = useTheme()
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.secondaryButton,
        { borderColor: palette.danger },
        pressed && { backgroundColor: palette.sand },
      ]}
    >
      <Text style={[styles.secondaryText, { color: palette.danger }]}>{label}</Text>
    </Pressable>
  )
}
