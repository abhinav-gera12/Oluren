import type { ComponentProps } from "react"
import { Pressable, Text, View } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { useTheme } from "../../theme"

export type SettingsMenuItem = {
  id: string
  label: string
  icon: ComponentProps<typeof Ionicons>["name"]
}

export function AccountSettingsMenu({
  sectionLabel,
  items,
  onItemPress,
}: {
  sectionLabel: string
  items: SettingsMenuItem[]
  onItemPress?: (item: SettingsMenuItem) => void
}) {
  const { styles, palette } = useTheme()

  return (
    <View style={{ gap: 8 }}>
      <Text style={styles.section}>{sectionLabel}</Text>
      <View style={[styles.card, { paddingVertical: 4, gap: 0 }]}>
        {items.map((item, index) => {
          const last = index === items.length - 1
          return (
            <View key={item.id}>
              <Pressable
                accessibilityRole="button"
                onPress={() => onItemPress?.(item)}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 12,
                  paddingVertical: 14,
                }}
              >
                <Ionicons name={item.icon} size={20} color={palette.ink} />
                <Text style={[styles.ink, { flex: 1 }]}>{item.label}</Text>
                <Ionicons name="chevron-forward" size={18} color={palette.inkSoft} />
              </Pressable>
              {last ? null : <View style={styles.divider} />}
            </View>
          )
        })}
      </View>
    </View>
  )
}
