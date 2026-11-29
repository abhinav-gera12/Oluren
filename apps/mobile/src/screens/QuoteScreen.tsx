import { useState } from "react";
import { Switch, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { catalogue, colors, inr, providers, quoteVisit } from "../domain";
import type { RootStackParamList } from "../navigation";
import { styles } from "../theme";
import { PrimaryButton, Receipt, Screen } from "../components/ui";

type Props = NativeStackScreenProps<RootStackParamList, "Quote">;

export function QuoteScreen({ navigation, route }: Props) {
  const { providerId, catalogueId } = route.params;
  const provider = providers.find((entry) => entry.id === providerId);
  const item = catalogue.find((entry) => entry.id === catalogueId);
  const [travelConfirmed, setTravelConfirmed] = useState(false);

  if (!provider || !item || provider.role !== item.role) {
    return (
      <Screen lightStatus>
        <Text style={styles.cardTitle}>This visit is not on the roster.</Text>
        <Text style={styles.body}>Go back and choose a caregiver who is listed.</Text>
      </Screen>
    );
  }

  const quote = quoteVisit({
    role: provider.role,
    hourlyRate: provider.hourlyRate,
    hours: item.hours,
    distanceKm: provider.distanceKm,
  });
  const payLocked = quote.needsSecondConfirm && !travelConfirmed;

  return (
    <Screen lightStatus>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.ink}>{provider.name}</Text>
        <Text style={styles.meta}>
          {provider.city} · {provider.distanceKm} km one way · {quote.role === "doctor" ? 1 : item.hours}{" "}
          {item.hours === 1 || quote.role === "doctor" ? "hour" : "hours"}
        </Text>
        <Text style={styles.price}>{inr(provider.hourlyRate)} / hour</Text>
      </View>

      <Text style={styles.body}>
        At or under 5 km is free. Above 5 km is ₹20 times the whole one-way distance, paid entirely to the caregiver.
      </Text>

      <Receipt quote={quote} />

      <Text style={styles.meta}>
        Platform keeps is the 5% platform fee plus Oluren's commission on care. The caregiver receives the rest of the care amount, plus the whole travel fee.
      </Text>

      {quote.needsSecondConfirm ? (
        <View style={styles.confirm}>
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={styles.cardTitle}>Confirm the travel fee</Text>
            <Text style={styles.body}>
              Travel is {inr(quote.travelInr)}, which is over ₹300. Pay stays off until this switch is on.
            </Text>
          </View>
          <Switch
            value={travelConfirmed}
            onValueChange={setTravelConfirmed}
            trackColor={{ false: colors.sand, true: colors.moss }}
            thumbColor={colors.foam}
            accessibilityLabel="Confirm travel fee"
          />
        </View>
      ) : null}

      <PrimaryButton
        label={`Pay ${inr(quote.customerPaysInr)}`}
        disabled={payLocked}
        onPress={() => {
          if (payLocked) return;
          navigation.navigate("Visit", { providerId: provider.id, catalogueId: item.id });
        }}
      />
    </Screen>
  );
}
