import type { ReactNode } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, inr, type Quote } from "../domain";
import { styles } from "../theme";

export function Screen({
  children,
  lightStatus,
}: {
  children: ReactNode;
  lightStatus?: boolean;
}) {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: lightStatus ? 16 : insets.top + 20,
          paddingBottom: insets.bottom + 28,
        },
      ]}
    >
      <StatusBar style={lightStatus ? "light" : "dark"} />
      {children}
    </ScrollView>
  );
}

export function PrimaryButton({
  label,
  onPress,
  disabled,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        disabled && styles.buttonDisabled,
        pressed && !disabled && styles.buttonPressed,
      ]}
    >
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
}

export function SecondaryButton({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.secondaryButton,
        pressed && { backgroundColor: colors.sand },
      ]}
    >
      <Text style={styles.secondaryText}>{label}</Text>
    </Pressable>
  );
}

export function Receipt({ quote }: { quote: Quote }) {
  return (
    <View style={styles.card}>
      <MoneyRow label="Care" value={inr(quote.careInr)} />
      <MoneyRow label="Travel" value={inr(quote.travelInr)} accent />
      <MoneyRow label="Platform fee (5%)" value={inr(quote.platformFeeInr)} />
      <View style={styles.divider} />
      <MoneyRow label="Customer total" value={inr(quote.customerPaysInr)} accent strong />
      <MoneyRow label="Caregiver receives" value={inr(quote.caregiverReceivesInr)} />
      <MoneyRow label="Platform keeps" value={inr(quote.platformKeepsInr)} />
    </View>
  );
}

function MoneyRow({
  label,
  value,
  accent,
  strong,
}: {
  label: string;
  value: string;
  accent?: boolean;
  strong?: boolean;
}) {
  return (
    <View style={styles.row}>
      <Text style={[styles.rowLabel, strong && styles.rowStrong]}>{label}</Text>
      <Text
        style={[
          styles.rowValue,
          strong && styles.rowStrong,
          accent && { color: colors.clay },
        ]}
      >
        {value}
      </Text>
    </View>
  );
}
