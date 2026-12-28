export const INDUSTRY_PRESET_IDS = [
  'fitness_wellness',
  'clinics_rehab',
  'arts_skills',
  'sports_performance',
  'home_local_services',
] as const;

export type IndustryPresetId = (typeof INDUSTRY_PRESET_IDS)[number];

export interface IndustryPresetLabels {
  sectorName: string;
  leadLabel: string;
  offerLabel: string;
  bookingLabel: string;
}

export interface IndustryTerminology {
  organization: string;
  member: string;
  customer: string;
  staff: string;
  offering: string;
  session: string;
  group: string;
  billingCycle: string;
}

export declare const NEUTRAL_LABELS: Readonly<IndustryPresetLabels>;
export declare function isIndustryPresetId(value: unknown): value is IndustryPresetId;
export declare function normalizeIndustryPresetId(value: unknown): IndustryPresetId | null;
export declare function resolvePresetLabels(
  presetId: string | null | undefined,
): IndustryPresetLabels;
export declare function resolveTerminology(
  presetId: string | null | undefined,
): IndustryTerminology;
