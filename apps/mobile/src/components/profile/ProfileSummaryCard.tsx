import { Pressable, Text, View } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { Avatar } from "../common/Avatar"
import { ROLE_LABEL, type CareRole } from "../../session"
import { useTheme } from "../../theme"

export function ProfileSummaryCard({
  displayName,
  subtitle,
  role,
  onPress,
}: {
  displayName: string
  subtitle: string
  role: CareRole
  onPress?: () => void
}) {
  const { styles, palette } = useTheme()
  const content = (
    <>
      <Avatar name={displayName} size={64} />
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={styles.cardTitle}>{displayName}</Text>
        <Text style={styles.meta}>{ROLE_LABEL[role]}</Text>
        <Text style={styles.body}>{subtitle}</Text>
      </View>
      {onPress ? <Ionicons name="chevron-forward" size={20} color={palette.inkSoft} /> : null}
    </>
  )

  if (onPress) {
    return (
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={[styles.card, { flexDirection: "row", alignItems: "center", gap: 14 }]}
      >
        {content}
      </Pressable>
    )
  }

  return (
    <View style={[styles.card, { flexDirection: "row", alignItems: "center", gap: 14 }]}>
      {content}
    </View>
  )
}
