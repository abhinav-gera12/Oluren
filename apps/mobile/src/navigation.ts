import type { CareRole } from "./domain";

export type RootStackParamList = {
  Home: undefined;
  Book: { role: CareRole } | undefined;
  Quote: { providerId: string; catalogueId: string };
  Kyc: undefined;
  Visit: { providerId: string; catalogueId: string };
};
