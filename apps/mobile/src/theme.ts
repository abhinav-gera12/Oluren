import { createContext, createElement, useContext, useMemo, useState, type ReactNode } from "react";
import { Platform, StyleSheet } from "react-native";
import { colors, darkColors, type Palette } from "./domain";

export { colors };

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
    paddingHorizontal: 20,
    paddingBottom: 32,
    gap: 14,
  },
  wordmark: {
    fontFamily: serif,
    fontSize: 46,
    lineHeight: 52,
    color: palette.wordmark,
    letterSpacing: -0.4,
  },
  pronounce: {
    marginTop: -6,
    color: palette.inkSoft,
    fontSize: 15,
    letterSpacing: 0.4,
  },
  tagline: {
    color: palette.ink,
    fontSize: 20,
    lineHeight: 28,
    maxWidth: 340,
  },
  section: {
    color: palette.inkSoft,
    fontSize: 13,
    letterSpacing: 0.6,
    textTransform: "uppercase",
    marginTop: 6,
  },
  card: {
    backgroundColor: palette.foam,
    borderColor: palette.line,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    gap: 6,
  },
  cardSelected: {
    borderColor: palette.spruce,
    backgroundColor: palette.sand,
  },
  cardTitle: {
    color: palette.ink,
    fontSize: 17,
    fontWeight: "600",
  },
  body: {
    color: palette.inkSoft,
    fontSize: 15,
    lineHeight: 22,
  },
  ink: {
    color: palette.ink,
    fontSize: 15,
    lineHeight: 22,
  },
  price: {
    color: palette.clay,
    fontSize: 16,
    fontWeight: "600",
  },
  priceDeep: {
    color: palette.clayDeep,
    fontSize: 13,
  },
  meta: {
    color: palette.inkSoft,
    fontSize: 13,
    lineHeight: 18,
  },
  button: {
    backgroundColor: palette.spruce,
    borderRadius: 14,
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
  },
  buttonPressed: {
    backgroundColor: palette.moss,
  },
  buttonDisabled: {
    opacity: 0.45,
  },
  buttonText: {
    color: palette.onTeal,
    fontSize: 16,
    fontWeight: "600",
  },
  secondaryButton: {
    backgroundColor: palette.foam,
    borderRadius: 14,
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: palette.spruce,
  },
  secondaryText: {
    color: palette.wordmark,
    fontSize: 16,
    fontWeight: "600",
  },
  wrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    backgroundColor: palette.foam,
    borderColor: palette.line,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  chipOn: {
    backgroundColor: palette.spruce,
    borderColor: palette.spruce,
  },
  chipText: {
    color: palette.ink,
    fontSize: 14,
  },
  chipTextOn: {
    color: palette.onTeal,
    fontWeight: "600",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: 12,
    paddingVertical: 6,
  },
  rowLabel: {
    color: palette.inkSoft,
    fontSize: 15,
    flex: 1,
  },
  rowValue: {
    color: palette.ink,
    fontSize: 15,
    fontVariant: ["tabular-nums"],
  },
  rowStrong: {
    color: palette.ink,
    fontSize: 17,
    fontWeight: "700",
  },
  divider: {
    height: 1,
    backgroundColor: palette.line,
    marginVertical: 4,
  },
  confirm: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: palette.foam,
    borderColor: palette.line,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
  },
  step: {
    flexDirection: "row",
    gap: 12,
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
    fontSize: 13,
    fontWeight: "600",
  },
  stepIndexOn: {
    color: palette.onTeal,
    fontSize: 13,
    fontWeight: "600",
  },
  input: {
    backgroundColor: palette.foam,
    borderColor: palette.line,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    color: palette.ink,
    fontSize: 16,
  },
  good: {
    color: palette.good,
    fontSize: 15,
    lineHeight: 22,
  },
  danger: {
    color: palette.danger,
    fontSize: 15,
    lineHeight: 22,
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

function storedMode(): ColorMode {
  try {
    const saved = globalThis.localStorage?.getItem(MODE_KEY)
    if (saved === "dark" || saved === "light") return saved
  } catch {
    /* A native build has no localStorage. */
  }
  return "light"
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ColorMode>(storedMode)
  const palette = mode === "dark" ? darkColors : colors
  const styles = useMemo(() => makeStyles(palette), [palette])
  const value = useMemo(() => ({
    mode,
    palette,
    styles,
    toggleMode: () => setMode((current) => {
      const next = current === "dark" ? "light" : "dark"
      try { globalThis.localStorage?.setItem(MODE_KEY, next) } catch { /* Native builds keep the choice for this session. */ }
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
