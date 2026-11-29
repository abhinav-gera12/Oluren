import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { BRAND, type CareRole } from "../domain";
import type { RootStackParamList } from "../navigation";
import { styles } from "../theme";
import { PrimaryButton, Screen, SecondaryButton } from "../components/ui";

const ROLES: { role: CareRole; title: string; body: string }[] = [
  {
    role: "helper",
    title: "Helper",
    body: "Bathing, meals, mobility, company, and medicine reminders.",
  },
  {
    role: "nurse",
    title: "Nurse",
    body: "Vitals, wound care, and injections. A prescription is required.",
  },
  {
    role: "doctor",
    title: "Doctor",
    body: "A consultation at home. Not a shift, and not an ICU.",
  },
];

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export function HomeScreen({ navigation }: Props) {
  const [role, setRole] = useState<CareRole>("helper");

  return (
    <Screen>
      <Text style={styles.wordmark} accessibilityRole="header">
        {BRAND.name}
      </Text>
      <Text style={styles.pronounce}>{BRAND.pronunciation}</Text>
      <Text style={styles.tagline}>{BRAND.line}</Text>
      <Text style={styles.section}>Who you need</Text>
      {ROLES.map((item) => {
        const selected = item.role === role;
        return (
          <Pressable
            key={item.role}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            onPress={() => setRole(item.role)}
            style={[styles.card, selected && styles.cardSelected]}
          >
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.body}>{item.body}</Text>
          </Pressable>
        );
      })}
      <PrimaryButton
        label="Book"
        onPress={() => navigation.navigate("Book", { role })}
      />
      <SecondaryButton
        label="Caregiver KYC"
        onPress={() => navigation.navigate("Kyc")}
      />
      <View>
        <Text style={styles.meta}>
          The receipt shows care, travel, the platform fee, what you pay, what the caregiver receives, and what Oluren keeps.
        </Text>
      </View>
    </Screen>
  );
}
