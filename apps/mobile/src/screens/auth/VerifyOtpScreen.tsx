import { useState } from "react"
import { Pressable, Text, TextInput, View } from "react-native"
import type { NativeStackScreenProps } from "@react-navigation/native-stack"
import { PrimaryButton, Screen, ScreenHeader } from "../../components"
import { OTP_LENGTH, VERIFY_OTP_COPY } from "../../constants/auth"
import type { AuthStackParamList } from "../../navigation/types"
import { useSession } from "../../session"
import { authService } from "../../services/authService"
import { Spacing, useTheme } from "../../theme"

type Props = NativeStackScreenProps<AuthStackParamList, "VerifyOtp">

export function VerifyOtpScreen({ navigation, route }: Props) {
  const { role, identifier, maskedDestination } = route.params
  const { signIn } = useSession()
  const { styles, palette } = useTheme()
  const [otp, setOtp] = useState("")
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  const verify = async () => {
    if (busy) return
    setBusy(true)
    setError("")
    try {
      const result = await authService.verifyOtp(identifier, otp, role)
      if (!result.success || !result.user) {
        setError(result.errorMessage ?? "Enter a valid verification code.")
        setBusy(false)
        return
      }
      await signIn(result.user)
    } catch {
      setError("Unable to verify code. Please try again.")
      setBusy(false)
    }
  }

  const resend = async () => {
    setError("")
    setOtp("")
    const result = await authService.sendOtp(identifier, role)
    if (!result.success) {
      setError(result.errorMessage ?? "Could not resend code.")
    }
  }

  return (
    <Screen>
      <ScreenHeader
        title={VERIFY_OTP_COPY.title}
        onBackPress={() => navigation.goBack()}
      />
      <Text style={styles.body}>
        {VERIFY_OTP_COPY.subtitlePrefix} {maskedDestination}
      </Text>
      <Text style={styles.meta}>Demo build: any {OTP_LENGTH}-digit code works.</Text>

      <TextInput
        value={otp}
        onChangeText={(value) => {
          setOtp(value.replace(/\D/g, "").slice(0, OTP_LENGTH))
          setError("")
        }}
        keyboardType="number-pad"
        maxLength={OTP_LENGTH}
        placeholder={"• ".repeat(OTP_LENGTH).trim()}
        placeholderTextColor={palette.inkSoft}
        style={[styles.input, { letterSpacing: 8, textAlign: "center", fontSize: 22 }]}
        accessibilityLabel="Verification code"
      />

      {error ? <Text style={styles.danger}>{error}</Text> : null}

      <PrimaryButton
        label={busy ? "Verifying…" : VERIFY_OTP_COPY.verifyButton}
        disabled={busy || otp.length !== OTP_LENGTH}
        onPress={() => void verify()}
      />

      <Pressable accessibilityRole="button" onPress={() => void resend()} style={{ paddingVertical: Spacing.sm }}>
        <Text style={[styles.meta, { color: palette.spruce, fontWeight: "600", textAlign: "center" }]}>
          {VERIFY_OTP_COPY.resendAction}
        </Text>
      </Pressable>
    </Screen>
  )
}
