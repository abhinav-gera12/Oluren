import { useMemo, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import {
  catalogue,
  cities,
  inr,
  providersFor,
  travelFeeInr,
  type CareRole,
} from "../domain";
import type { RootStackParamList } from "../navigation";
import { colors, styles } from "../theme";
import { PrimaryButton, Screen } from "../components/ui";

const ROLE_LABEL: Record<CareRole, string> = {
  helper: "helper",
  nurse: "nurse",
  doctor: "doctor",
};

type Props = NativeStackScreenProps<RootStackParamList, "Book">;

export function BookScreen({ navigation, route }: Props) {
  const initialRole = route.params?.role ?? "helper";
  const initialItem =
    catalogue.find((item) => item.role === initialRole) ?? catalogue[0];
  const [city, setCity] = useState<string | null>("Delhi NCR");
  const [catalogueId, setCatalogueId] = useState(initialItem.id);
  const [phone, setPhone] = useState("");
  const [callbackNoted, setCallbackNoted] = useState(false);

  const item = catalogue.find((entry) => entry.id === catalogueId) ?? catalogue[0];
  const matches = useMemo(
    () => providersFor(item.role, city ?? undefined),
    [item.role, city],
  );

  const chooseCity = (next: string | null) => {
    setCity(next);
    setCallbackNoted(false);
  };

  return (
    <Screen lightStatus>
      <Text style={styles.section}>City</Text>
      <View style={styles.wrap}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: city === null }}
          onPress={() => chooseCity(null)}
          style={[styles.chip, city === null && styles.chipOn]}
        >
          <Text style={[styles.chipText, city === null && styles.chipTextOn]}>Any city</Text>
        </Pressable>
        {cities.map((name) => {
          const selected = city === name;
          return (
            <Pressable
              key={name}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => chooseCity(name)}
              style={[styles.chip, selected && styles.chipOn]}
            >
              <Text style={[styles.chipText, selected && styles.chipTextOn]}>{name}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.section}>Care</Text>
      {catalogue.map((entry) => {
        const selected = entry.id === item.id;
        return (
          <Pressable
            key={entry.id}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            onPress={() => setCatalogueId(entry.id)}
            style={[styles.card, selected && styles.cardSelected]}
          >
            <Text style={styles.cardTitle}>{entry.title}</Text>
            <Text style={styles.body}>{entry.blurb}</Text>
            <Text style={styles.meta}>{entry.hours} {entry.hours === 1 ? "hour" : "hours"}</Text>
          </Pressable>
        );
      })}

      <Text style={styles.section}>
        {city ? `${ROLE_LABEL[item.role]} in ${city}` : `${ROLE_LABEL[item.role]} in any city`}
      </Text>

      {matches.length === 0 ? (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>No one on the roster</Text>
          <Text style={styles.ink}>
            {city
              ? `No verified ${ROLE_LABEL[item.role]} covers ${city}.`
              : `No verified ${ROLE_LABEL[item.role]} is on the roster in any city.`}
          </Text>
          <Text style={styles.body}>
            Oluren does not invent people to fill a gap. The list stays empty until someone real is verified for this work.
          </Text>
          {city ? (
            <PrimaryButton label="Any city" onPress={() => chooseCity(null)} />
          ) : null}
          <Text style={styles.body}>
            Callback: leave a phone number and Oluren can call when a verified {ROLE_LABEL[item.role]} covers {city ?? "a city you need"}. This demo keeps the number on this screen only. It is not uploaded, and it does not add a caregiver.
          </Text>
          <TextInput
            value={phone}
            onChangeText={(value) => {
              setPhone(value);
              setCallbackNoted(false);
            }}
            keyboardType="phone-pad"
            placeholder="Phone number"
            placeholderTextColor={colors.inkSoft}
            style={styles.input}
            accessibilityLabel="Callback phone number"
          />
          <PrimaryButton
            label="Request a callback"
            disabled={phone.replace(/\D/g, "").length < 8}
            onPress={() => setCallbackNoted(true)}
          />
          {callbackNoted ? (
            <Text style={styles.good}>
              Callback noted for {city ?? "any city"}. No caregiver was added.
            </Text>
          ) : null}
        </View>
      ) : (
        matches.map((provider) => {
          const travel = travelFeeInr(provider.distanceKm);
          return (
            <Pressable
              key={provider.id}
              accessibilityRole="button"
              onPress={() =>
                navigation.navigate("Quote", {
                  providerId: provider.id,
                  catalogueId: item.id,
                })
              }
              style={styles.card}
            >
              <Text style={styles.cardTitle}>{provider.name}</Text>
              <Text style={styles.meta}>
                {provider.city} · {provider.distanceKm} km · {provider.years} years · {provider.rating.toFixed(1)}
              </Text>
              <Text style={styles.price}>{inr(provider.hourlyRate)} / hour</Text>
              <Text style={travel > 0 ? styles.priceDeep : styles.meta}>
                {travel > 0 ? `Travel ${inr(travel)}` : "Travel free"}
              </Text>
              <Text style={styles.body}>{provider.skills.join(", ")}</Text>
            </Pressable>
          );
        })
      )}
    </Screen>
  );
}
