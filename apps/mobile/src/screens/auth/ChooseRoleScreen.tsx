import { useState } from "react"
import { Pressable, Text, View } from "react-native"
import type { NativeStackScreenProps } from "@react-navigation/native-stack"
import { BrandHeader, PrimaryButton, Screen } from "../../components"
import { CHOOSE_ROLE_COPY } from "../../constants/auth"
import type { AuthStackParamList } from "../../navigation/types"
import { ROLE_BLURB, ROLE_LABEL, type CareRole } from "../../session"
import { Spacing, useTheme } from "../../theme"

const ROLES: CareRole[] = ["Customer", "Provider", "Admin"]

type Props = NativeStackScreenProps<AuthStackParamList, "ChooseRole">

export function ChooseRoleScreen({ navigation }: Props) {
  const { styles, palette } = useTheme()
  const [role, setRole] = useState<CareRole>("Customer")

  return (
    <Screen>
      <BrandHeader>
        <Text style={styles.tagline}>{CHOOSE_ROLE_COPY.subtitle}</Text>
      </BrandHeader>

      <Text style={[styles.pageTitle, { marginTop: Spacing.sm }]}>
        {CHOOSE_ROLE_COPY.welcomeBack}
      </Text>
      <Text style={styles.section}>{CHOOSE_ROLE_COPY.sectionLabel}</Text>

      <View style={{ gap: Spacing.md }}>
        {ROLES.map((item) => {
          const selected = role === item
          return (
            <Pressable
              key={item}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => setRole(item)}
              style={[styles.card, selected && styles.cardSelected]}
            >
              <Text style={styles.cardTitle}>{ROLE_LABEL[item]}</Text>
              <Text style={styles.body}>{ROLE_BLURB[item]}</Text>
              {selected ? (
                <Text style={[styles.meta, { color: palette.spruce, fontWeight: "600" }]}>
                  Selected
                </Text>
              ) : null}
            </Pressable>
          )
        })}
      </View>

      <PrimaryButton
        label={CHOOSE_ROLE_COPY.continue}
        onPress={() => navigation.navigate("Login", { role })}
      />
    </Screen>
  )
}
