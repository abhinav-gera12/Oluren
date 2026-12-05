import AsyncStorage from "@react-native-async-storage/async-storage"
import type { AuthSession } from "./types"

const SESSION_KEY = "carevia.auth.session"

export async function loadSession(): Promise<AuthSession | null> {
  try {
    const raw = await AsyncStorage.getItem(SESSION_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as AuthSession
    if (!parsed?.user?.id || !parsed.user.role) return null
    return parsed
  } catch {
    return null
  }
}

export async function saveSession(session: AuthSession) {
  await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

export async function clearSession() {
  await AsyncStorage.removeItem(SESSION_KEY)
}
