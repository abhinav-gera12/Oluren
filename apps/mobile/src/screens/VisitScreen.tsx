import { useState } from "react";
import { Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { catalogue, providers, quoteVisit } from "../domain";
import type { RootStackParamList } from "../navigation";
import { styles } from "../theme";
import { PrimaryButton, Receipt, Screen } from "../components/ui";

const VISIT_STATES = ["Requested", "Accepted", "En route", "Arrived", "Completed"] as const;

type Props = NativeStackScreenProps<RootStackParamList, "Visit">;

export function VisitScreen({ route }: Props) {
  const { providerId, catalogueId } = route.params;
  const provider = providers.find((entry) => entry.id === providerId);
  const item = catalogue.find((entry) => entry.id === catalogueId);
  const [stateIndex, setStateIndex] = useState(0);

  if (!provider || !item || provider.role !== item.role) {
    return (
      <Screen lightStatus>
        <Text style={styles.cardTitle}>This visit is not on the roster.</Text>
      </Screen>
    );
  }

  const quote = quoteVisit({
    role: provider.role,
    hourlyRate: provider.hourlyRate,
    hours: item.hours,
    distanceKm: provider.distanceKm,
  });
  const current = VISIT_STATES[stateIndex];

  return (
    <Screen lightStatus>
      <View style={styles.card}>
        <Text style={styles.meta}>Paid visit</Text>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.ink}>{provider.name}</Text>
        <Text style={styles.meta}>
          {provider.city} · {provider.distanceKm} km one way
        </Text>
      </View>

      <Text style={styles.section}>Visit</Text>
      <View style={styles.card}>
        {VISIT_STATES.map((label, index) => {
          const done = index < stateIndex;
          const active = index === stateIndex;
          return (
            <View key={label} style={styles.step}>
              <View
                style={[
                  styles.stepMark,
                  done && styles.stepMarkDone,
                  active && styles.stepMarkOn,
                ]}
              >
                <Text style={done || active ? styles.stepIndexOn : styles.stepIndex}>
                  {index + 1}
                </Text>
              </View>
              <View style={{ flex: 1, paddingTop: 3 }}>
                <Text style={[styles.cardTitle, !done && !active && styles.meta]}>{label}</Text>
                {active ? <Text style={styles.meta}>Current state</Text> : null}
              </View>
            </View>
          );
        })}
      </View>

      {current === "Completed" ? (
        <Text style={styles.good}>
          This visit is complete. The receipt below is what you and the caregiver can both see.
        </Text>
      ) : (
        <PrimaryButton
          label={`Advance to ${VISIT_STATES[stateIndex + 1]}`}
          onPress={() => setStateIndex((value) => Math.min(value + 1, VISIT_STATES.length - 1))}
        />
      )}

      <Text style={styles.section}>Receipt</Text>
      <Text style={styles.body}>
        At or under 5 km is free. Above 5 km is ₹20 times the whole one-way distance, paid entirely to the caregiver.
      </Text>
      <Receipt quote={quote} />
    </Screen>
  );
}
