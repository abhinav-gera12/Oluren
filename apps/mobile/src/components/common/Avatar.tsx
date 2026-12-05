import { StyleSheet, Text, View } from "react-native"
import { useTheme } from "../../theme"

export function Avatar({
  name,
  size = 56,
}: {
  name: string
  size?: number
}) {
  const { palette } = useTheme()
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")

  return (
    <View
      style={[
        styles.avatar,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: palette.spruce,
        },
      ]}
    >
      <Text style={[styles.initials, { fontSize: size * 0.36, color: palette.onTeal }]}>
        {initials || "?"}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: "center",
    justifyContent: "center",
  },
  initials: {
    fontWeight: "700",
  },
})
