import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { cities } from "../domain";
import type { RootStackParamList } from "../navigation";
import { styles } from "../theme";
import { PrimaryButton, Screen } from "../components/ui";

const STEPS = ["Location", "ID", "Live video", "Same frame"] as const;

const ID_TYPES = [
  { id: "passport", label: "Passport" },
  { id: "dl", label: "Driving licence" },
  { id: "voter", label: "Voter ID" },
  { id: "pan", label: "PAN" },
] as const;

type Props = NativeStackScreenProps<RootStackParamList, "Kyc">;

export function KycScreen({ navigation }: Props) {
  const [step, setStep] = useState(0);
  const [city, setCity] = useState<string | null>(null);
  const [idType, setIdType] = useState<string | null>(null);
  const [blinked, setBlinked] = useState(false);
  const [turned, setTurned] = useState(false);
  const [sameFrame, setSameFrame] = useState(false);
  const finished = step >= STEPS.length;

  const canContinue =
    (step === 0 && city !== null) ||
    (step === 1 && idType !== null) ||
    (step === 2 && blinked && turned) ||
    (step === 3 && sameFrame);

  return (
    <Screen lightStatus>
      {finished ? (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Submitted for review</Text>
          <Text style={styles.ink}>
            A reviewer approves caregivers before the first payout.
          </Text>
          <Text style={styles.body}>
            You can take visits after that approval. Oluren does not pay out on an unfinished check.
            {city ? ` City noted: ${city}.` : ""}
            {idType ? ` ID type: ${ID_TYPES.find((entry) => entry.id === idType)?.label}.` : ""}
          </Text>
        </View>
      ) : (
        <>
          <Text style={styles.section}>
            Step {step + 1} of {STEPS.length}
          </Text>
          <Text style={styles.cardTitle}>{STEPS[step]}</Text>

          {step === 0 ? (
            <View style={{ gap: 10 }}>
              <Text style={styles.body}>
                Choose the city where you will take visits. The roster only lists caregivers who cover a real city.
              </Text>
              <View style={styles.wrap}>
                {cities.map((name) => {
                  const selected = city === name;
                  return (
                    <Pressable
                      key={name}
                      accessibilityRole="button"
                      accessibilityState={{ selected }}
                      onPress={() => setCity(name)}
                      style={[styles.chip, selected && styles.chipOn]}
                    >
                      <Text style={[styles.chipText, selected && styles.chipTextOn]}>{name}</Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          ) : null}

          {step === 1 ? (
            <View style={{ gap: 10 }}>
              <Text style={styles.body}>
                Choose one ID a reviewer can match to your face. Aadhaar numbers are not stored.
              </Text>
              {ID_TYPES.map((entry) => {
                const selected = idType === entry.id;
                return (
                  <Pressable
                    key={entry.id}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    onPress={() => setIdType(entry.id)}
                    style={[styles.card, selected && styles.cardSelected]}
                  >
                    <Text style={styles.cardTitle}>{entry.label}</Text>
                  </Pressable>
                );
              })}
            </View>
          ) : null}

          {step === 2 ? (
            <View style={{ gap: 10 }}>
              <Text style={styles.body}>
                A live video needs a blink, plus a second challenge. This demo does not open the camera or upload a recording. Mark both checks when you have done them.
              </Text>
              <CheckRow
                label="Blink"
                detail="Blink once so the reviewer sees a live person."
                checked={blinked}
                onPress={() => setBlinked((value) => !value)}
              />
              <CheckRow
                label="Second challenge"
                detail="Turn your head slowly to the left."
                checked={turned}
                onPress={() => setTurned((value) => !value)}
              />
            </View>
          ) : null}

          {step === 3 ? (
            <View style={{ gap: 10 }}>
              <Text style={styles.body}>
                Hold the same ID beside your face so both are in one frame. The reviewer compares that frame with the document you chose. Aadhaar numbers are not stored.
              </Text>
              <CheckRow
                label="Same frame"
                detail="The ID is beside the face in one frame."
                checked={sameFrame}
                onPress={() => setSameFrame((value) => !value)}
              />
            </View>
          ) : null}
        </>
      )}

      {finished ? (
        <PrimaryButton label="Done" onPress={() => navigation.popToTop()} />
      ) : (
        <PrimaryButton
          label={step === STEPS.length - 1 ? "Finish" : "Continue"}
          disabled={!canContinue}
          onPress={() => {
            if (!canContinue) return;
            setStep((value) => value + 1);
          }}
        />
      )}
    </Screen>
  );
}

function CheckRow({
  label,
  detail,
  checked,
  onPress,
}: {
  label: string;
  detail: string;
  checked: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      onPress={onPress}
      style={[styles.card, checked && styles.cardSelected]}
    >
      <Text style={styles.cardTitle}>{checked ? "Checked · " : ""}{label}</Text>
      <Text style={styles.body}>{detail}</Text>
    </Pressable>
  );
}
