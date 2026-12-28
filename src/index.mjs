import { readFileSync } from 'node:fs';

const data = JSON.parse(readFileSync(new URL('../presets.json', import.meta.url), 'utf8'));

/** @type {readonly string[]} */
export const INDUSTRY_PRESET_IDS = Object.freeze(data.presets.map((preset) => preset.id));

/** @type {Readonly<{sectorName: string, leadLabel: string, offerLabel: string, bookingLabel: string}>} */
export const NEUTRAL_LABELS = Object.freeze({ ...data.neutralFallback });

const presetMap = new Map(data.presets.map((preset) => [preset.id, Object.freeze(preset)]));

export function isIndustryPresetId(value) {
  return typeof value === 'string' && presetMap.has(value.trim());
}

export function normalizeIndustryPresetId(value) {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return presetMap.has(trimmed) ? trimmed : null;
}

export function resolvePresetLabels(presetId) {
  const id = normalizeIndustryPresetId(presetId);
  if (!id) return NEUTRAL_LABELS;
  const { sectorName, leadLabel, offerLabel, bookingLabel } = presetMap.get(id);
  return { sectorName, leadLabel, offerLabel, bookingLabel };
}

export function resolveTerminology(presetId) {
  const id = normalizeIndustryPresetId(presetId);
  if (!id) {
    return {
      organization: 'Business',
      member: 'Member',
      customer: 'Customer',
      staff: 'Staff',
      offering: 'Service',
      session: 'Session',
      group: 'Group',
      billingCycle: 'Billing Cycle',
    };
  }
  return { ...presetMap.get(id).terminology };
}
