import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import { clearSession, loadSession, saveSession } from "./storage"
import type { AuthSession, CareRole, SessionUser } from "./types"

type SessionContextValue = {
  ready: boolean
  isAuthenticated: boolean
  user: SessionUser | null
  role: CareRole | null
  signIn: (user: SessionUser) => Promise<void>
  signOut: () => Promise<void>
}

const SessionContext = createContext<SessionContextValue | null>(null)

export function SessionProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  const [user, setUser] = useState<SessionUser | null>(null)

  useEffect(() => {
    let cancelled = false
    loadSession()
      .then((session) => {
        if (!cancelled && session) setUser(session.user)
      })
      .finally(() => {
        if (!cancelled) setReady(true)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const signIn = useCallback(async (next: SessionUser) => {
    const session: AuthSession = { user: next }
    await saveSession(session)
    setUser(next)
  }, [])

  const signOut = useCallback(async () => {
    await clearSession()
    setUser(null)
  }, [])

  const value = useMemo<SessionContextValue>(() => ({
    ready,
    isAuthenticated: !!user,
    user,
    role: user?.role ?? null,
    signIn,
    signOut,
  }), [ready, user, signIn, signOut])

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}

export function useSession() {
  const value = useContext(SessionContext)
  if (!value) throw new Error("CareVia session is missing")
  return value
}
