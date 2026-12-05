import { createContext, createElement, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { Platform, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { colors, darkColors, type Palette } from "./domain";
import { FontSize, LineHeight, Radius, Spacing } from "./theme/tokens";

export { colors };
export { FontSize, IconSize, LineHeight, Radius, Spacing } from "./theme/tokens";

export type ColorMode = "light" | "dark";

export const serif =
  Platform.select({
    ios: "Georgia",
    android: "serif",
    web: "Georgia, 'Iowan Old Style', Palatino, serif",
    default: "serif",
  }) ?? "serif";

export function makeStyles(palette: Palette) {
  return StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: palette.paper,
  },
  content: {
    paddingHorizontal: Spacing.xxl,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.mdPlus,
  },
  wordmark: {
    fontFamily: serif,
    fontSize: 40,
    lineHeight: 46,
    color: palette.wordmark,
    letterSpacing: -0.4,
  },
  pronounce: {
    marginTop: -6,
    color: palette.inkSoft,
    fontSize: FontSize.md,
    letterSpacing: 0.4,
  },
  tagline: {
    color: palette.ink,
    fontSize: FontSize.xl,
    lineHeight: LineHeight.xl,
    maxWidth: 340,
  },
  pageTitle: {
    color: palette.ink,
    fontSize: FontSize.xl,
    lineHeight: LineHeight.xl,
    fontWeight: "600",
  },
  pageSubtitle: {
    color: palette.inkSoft,
    fontSize: FontSize.xs,
    lineHeight: LineHeight.xs,
    fontWeight: "500",
  },
  section: {
    color: palette.inkSoft,
    fontSize: FontSize.sm,
    letterSpacing: 0.6,
    textTransform: "uppercase",
    marginTop: Spacing.xs,
  },
  card: {
    backgroundColor: palette.foam,
    borderColor: palette.line,
    borderWidth: 1,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    gap: Spacing.xs,
  },
  cardSelected: {
    borderColor: palette.spruce,
    backgroundColor: palette.sand,
  },
  cardTitle: {
    color: palette.ink,
    fontSize: FontSize.lg,
    lineHeight: LineHeight.lg,
    fontWeight: "600",
  },
  body: {
    color: palette.inkSoft,
    fontSize: FontSize.md,
    lineHeight: LineHeight.lg,
  },
  ink: {
    color: palette.ink,
    fontSize: FontSize.md,
    lineHeight: LineHeight.lg,
  },
  price: {
    color: palette.clay,
    fontSize: FontSize.lg,
    fontWeight: "600",
  },
  priceDeep: {
    color: palette.clayDeep,
    fontSize: FontSize.sm,
  },
  meta: {
    color: palette.inkSoft,
    fontSize: FontSize.sm,
    lineHeight: LineHeight.sm,
  },
  button: {
    backgroundColor: palette.spruce,
    borderRadius: Radius.md,
    minHeight: Spacing.control,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.lg,
  },
  buttonPressed: {
    backgroundColor: palette.moss,
  },
  buttonDisabled: {
    opacity: 0.45,
  },
  buttonText: {
    color: palette.onTeal,
    fontSize: FontSize.lg,
    fontWeight: "600",
  },
  secondaryButton: {
    backgroundColor: palette.foam,
    borderRadius: Radius.md,
    minHeight: Spacing.control,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.lg,
    borderWidth: 1,
    borderColor: palette.spruce,
  },
  secondaryText: {
    color: palette.wordmark,
    fontSize: FontSize.lg,
    fontWeight: "600",
  },
  wrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  chip: {
    backgroundColor: palette.foam,
    borderColor: palette.line,
    borderWidth: 1,
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  chipOn: {
    backgroundColor: palette.spruce,
    borderColor: palette.spruce,
  },
  chipText: {
    color: palette.ink,
    fontSize: FontSize.md,
  },
  chipTextOn: {
    color: palette.onTeal,
    fontWeight: "600",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  rowLabel: {
    color: palette.inkSoft,
    fontSize: FontSize.md,
    flex: 1,
  },
  rowValue: {
    color: palette.ink,
    fontSize: FontSize.md,
    fontVariant: ["tabular-nums"],
  },
  rowStrong: {
    color: palette.ink,
    fontSize: FontSize.lg,
    fontWeight: "700",
  },
  divider: {
    height: 1,
    backgroundColor: palette.line,
    marginVertical: Spacing.xs,
  },
  confirm: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    backgroundColor: palette.foam,
    borderColor: palette.line,
    borderWidth: 1,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
  },
  step: {
    flexDirection: "row",
    gap: Spacing.md,
    alignItems: "flex-start",
  },
  stepMark: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: palette.line,
    backgroundColor: palette.foam,
  },
  stepMarkOn: {
    backgroundColor: palette.spruce,
    borderColor: palette.spruce,
  },
  stepMarkDone: {
    backgroundColor: palette.good,
    borderColor: palette.good,
  },
  stepIndex: {
    color: palette.inkSoft,
    fontSize: FontSize.sm,
    fontWeight: "600",
  },
  stepIndexOn: {
    color: palette.onTeal,
    fontSize: FontSize.sm,
    fontWeight: "600",
  },
  input: {
    backgroundColor: palette.foam,
    borderColor: palette.line,
    borderWidth: 1,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    color: palette.ink,
    fontSize: FontSize.lg,
    minHeight: Spacing.control,
  },
  inputLabel: {
    color: palette.ink,
    fontSize: FontSize.sm,
    fontWeight: "600",
    marginBottom: Spacing.xs,
  },
  good: {
    color: palette.good,
    fontSize: FontSize.md,
    lineHeight: LineHeight.lg,
  },
  danger: {
    color: palette.danger,
    fontSize: FontSize.md,
    lineHeight: LineHeight.lg,
  },
  });
}

const ThemeContext = createContext<{
  mode: ColorMode
  palette: Palette
  styles: ReturnType<typeof makeStyles>
  toggleMode: () => void
} | null>(null)

const MODE_KEY = "carevia-color-mode"

function webStoredMode(): ColorMode {
  try {
    const saved = globalThis.localStorage?.getItem(MODE_KEY)
    if (saved === "dark" || saved === "light") return saved
  } catch {
    /* Ignore storage access errors. */
  }
  return "light"
}

async function persistMode(mode: ColorMode) {
  try {
    await AsyncStorage.setItem(MODE_KEY, mode)
  } catch {
    /* Persistence is best-effort. */
  }
  try {
    globalThis.localStorage?.setItem(MODE_KEY, mode)
  } catch {
    /* Web-only mirror for the existing key. */
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ColorMode>(webStoredMode)
  const palette = mode === "dark" ? darkColors : colors
  const styles = useMemo(() => makeStyles(palette), [palette])

  useEffect(() => {
    let cancelled = false
    AsyncStorage.getItem(MODE_KEY)
      .then((saved) => {
        if (!cancelled && (saved === "dark" || saved === "light")) setMode(saved)
      })
      .catch(() => {
        /* Keep the current mode. */
      })
    return () => {
      cancelled = true
    }
  }, [])

  const value = useMemo(() => ({
    mode,
    palette,
    styles,
    toggleMode: () => setMode((current) => {
      const next = current === "dark" ? "light" : "dark"
      void persistMode(next)
      return next
    }),
  }), [mode, palette, styles])
  return createElement(ThemeContext.Provider, { value }, children)
}

export function useTheme() {
  const value = useContext(ThemeContext)
  if (!value) throw new Error("CareVia theme is missing")
  return value
}

export const styles = makeStyles(colors)
