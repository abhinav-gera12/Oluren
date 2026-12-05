import { Text, View } from "react-native"
import { useTheme } from "../../theme"

export function EmptyState({
  title,
  body,
}: {
  title: string
  body: string
}) {
  const { styles } = useTheme()
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.body}>{body}</Text>
    </View>
  )
}
