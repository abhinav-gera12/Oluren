import { Platform, StyleSheet } from "react-native";
import { colors } from "./domain";

export { colors };

export const serif =
  Platform.select({
    ios: "Georgia",
    android: "serif",
    web: "Georgia, 'Iowan Old Style', Palatino, serif",
    default: "serif",
  }) ?? "serif";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.paper,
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
    color: colors.spruce,
    letterSpacing: -0.4,
  },
  pronounce: {
    marginTop: -6,
    color: colors.inkSoft,
    fontSize: 15,
    letterSpacing: 0.4,
  },
  tagline: {
    color: colors.ink,
    fontSize: 20,
    lineHeight: 28,
    maxWidth: 340,
  },
  section: {
    color: colors.inkSoft,
    fontSize: 13,
    letterSpacing: 0.6,
    textTransform: "uppercase",
    marginTop: 6,
  },
  card: {
    backgroundColor: colors.foam,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    gap: 6,
  },
  cardSelected: {
    borderColor: colors.spruce,
    backgroundColor: colors.sand,
  },
  cardTitle: {
    color: colors.ink,
    fontSize: 17,
    fontWeight: "600",
  },
  body: {
    color: colors.inkSoft,
    fontSize: 15,
    lineHeight: 22,
  },
  ink: {
    color: colors.ink,
    fontSize: 15,
    lineHeight: 22,
  },
  price: {
    color: colors.clay,
    fontSize: 16,
    fontWeight: "600",
  },
  priceDeep: {
    color: colors.clayDeep,
    fontSize: 13,
  },
  meta: {
    color: colors.inkSoft,
    fontSize: 13,
    lineHeight: 18,
  },
  button: {
    backgroundColor: colors.spruce,
    borderRadius: 14,
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
  },
  buttonPressed: {
    backgroundColor: colors.moss,
  },
  buttonDisabled: {
    opacity: 0.45,
  },
  buttonText: {
    color: colors.foam,
    fontSize: 16,
    fontWeight: "600",
  },
  secondaryButton: {
    backgroundColor: colors.foam,
    borderRadius: 14,
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: colors.spruce,
  },
  secondaryText: {
    color: colors.spruce,
    fontSize: 16,
    fontWeight: "600",
  },
  wrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    backgroundColor: colors.foam,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  chipOn: {
    backgroundColor: colors.spruce,
    borderColor: colors.spruce,
  },
  chipText: {
    color: colors.ink,
    fontSize: 14,
  },
  chipTextOn: {
    color: colors.foam,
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
    color: colors.inkSoft,
    fontSize: 15,
    flex: 1,
  },
  rowValue: {
    color: colors.ink,
    fontSize: 15,
    fontVariant: ["tabular-nums"],
  },
  rowStrong: {
    color: colors.ink,
    fontSize: 17,
    fontWeight: "700",
  },
  divider: {
    height: 1,
    backgroundColor: colors.line,
    marginVertical: 4,
  },
  confirm: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.foam,
    borderColor: colors.line,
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
    borderColor: colors.line,
    backgroundColor: colors.foam,
  },
  stepMarkOn: {
    backgroundColor: colors.spruce,
    borderColor: colors.spruce,
  },
  stepMarkDone: {
    backgroundColor: colors.good,
    borderColor: colors.good,
  },
  stepIndex: {
    color: colors.inkSoft,
    fontSize: 13,
    fontWeight: "600",
  },
  stepIndexOn: {
    color: colors.foam,
    fontSize: 13,
    fontWeight: "600",
  },
  input: {
    backgroundColor: colors.foam,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    color: colors.ink,
    fontSize: 16,
  },
  good: {
    color: colors.good,
    fontSize: 15,
    lineHeight: 22,
  },
  danger: {
    color: colors.danger,
    fontSize: 15,
    lineHeight: 22,
  },
});
