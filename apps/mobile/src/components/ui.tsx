import type { ReactNode } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { inrFromPaise } from "../api";
import { useTheme } from "../theme";

export function Screen({
  children,
  lightStatus,
}: {
  children: ReactNode;
  lightStatus?: boolean;
}) {
  const { styles, mode } = useTheme();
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
      <StatusBar style={lightStatus || mode === "dark" ? "light" : "dark"} />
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
  const { styles } = useTheme();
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
  disabled,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  const { styles, palette } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.secondaryButton,
        disabled && styles.buttonDisabled,
        pressed && !disabled && { backgroundColor: palette.sand },
      ]}
    >
      <Text style={styles.secondaryText}>{label}</Text>
    </Pressable>
  );
}

export function Receipt({
  serviceFeePaise,
  travelFeePaise,
  customerPaysPaise,
}: {
  serviceFeePaise: number
  travelFeePaise: number
  customerPaysPaise: number
}) {
  const { styles } = useTheme();
  return (
    <View style={styles.card}>
      <MoneyRow label="Service fee" value={inrFromPaise(serviceFeePaise)} />
      <MoneyRow label="Travel fee" value={inrFromPaise(travelFeePaise)} />
      <View style={styles.divider} />
      <MoneyRow label="Total due" value={inrFromPaise(customerPaysPaise)} strong />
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
  const { styles, palette } = useTheme();
  return (
    <View style={styles.row}>
      <Text style={[styles.rowLabel, strong && styles.rowStrong]}>{label}</Text>
      <Text
        style={[
          styles.rowValue,
          strong && styles.rowStrong,
          accent && { color: palette.clay },
        ]}
      >
        {value}
      </Text>
    </View>
  );
}
