import { useState } from "react"
import { Text, TextInput, View } from "react-native"
import type { NativeStackScreenProps } from "@react-navigation/native-stack"
import { PrimaryButton, Screen, ScreenHeader, SecondaryButton } from "../../components"
import { AUTH_COPY } from "../../constants/auth"
import type { AuthStackParamList } from "../../navigation/types"
import { ROLE_LABEL } from "../../session"
import { authService } from "../../services/authService"
import { hintForRole } from "../../services/authMockData"
import { Spacing, useTheme } from "../../theme"

type Props = NativeStackScreenProps<AuthStackParamList, "Login">

export function LoginScreen({ navigation, route }: Props) {
  const { role } = route.params
  const { styles, palette } = useTheme()
  const [identifier, setIdentifier] = useState(hintForRole(role))
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  const sendOtp = async () => {
    if (busy) return
    setBusy(true)
    setError("")
    try {
      const result = await authService.sendOtp(identifier, role)
      if (!result.success) {
        setError(result.errorMessage ?? "Unable to continue.")
        return
      }
      navigation.navigate("VerifyOtp", {
        role,
        identifier: identifier.trim(),
        maskedDestination: identifier.trim(),
      })
    } finally {
      setBusy(false)
    }
  }

  return (
    <Screen>
      <ScreenHeader
        title={AUTH_COPY.loginTitle}
        subtitle={ROLE_LABEL[role]}
        onBackPress={() => navigation.goBack()}
      />

      <View style={{ gap: Spacing.sm }}>
        <Text style={styles.inputLabel}>{AUTH_COPY.inputLabel}</Text>
        <TextInput
          value={identifier}
          onChangeText={(value) => {
            setIdentifier(value)
            setError("")
          }}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          placeholder={AUTH_COPY.inputPlaceholder}
          placeholderTextColor={palette.inkSoft}
          style={styles.input}
          accessibilityLabel={AUTH_COPY.inputLabel}
        />
        <Text style={styles.meta}>{AUTH_COPY.verificationHint}</Text>
        <Text style={styles.meta}>
          {AUTH_COPY.demoHintPrefix} {hintForRole(role)}
        </Text>
      </View>

      {error ? <Text style={styles.danger}>{error}</Text> : null}

      <PrimaryButton
        label={busy ? AUTH_COPY.submitting : AUTH_COPY.sendOtp}
        disabled={busy || !identifier.trim()}
        onPress={() => void sendOtp()}
      />
      <SecondaryButton label="Choose a different role" onPress={() => navigation.goBack()} />
    </Screen>
  )
}
