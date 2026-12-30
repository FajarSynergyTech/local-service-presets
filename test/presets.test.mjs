import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  INDUSTRY_PRESET_IDS,
  isIndustryPresetId,
  NEUTRAL_LABELS,
  normalizeIndustryPresetId,
  resolvePresetLabels,
  resolveTerminology,
} from '../src/index.mjs';

const presetsData = JSON.parse(readFileSync(new URL('../presets.json', import.meta.url), 'utf8'));
const schemaData = JSON.parse(
  readFileSync(new URL('../presets.schema.json', import.meta.url), 'utf8'),
);
const dartSource = readFileSync(
  new URL('../dart/lib/local_service_presets.dart', import.meta.url),
  'utf8',
);
const dtsSource = readFileSync(new URL('../src/index.d.ts', import.meta.url), 'utf8');

test('canonical presets satisfy structural schema rules and type declarations', () => {
  assert.equal(presetsData.schemaVersion, schemaData.properties.schemaVersion.const);
  assert.equal(presetsData.presets.length, schemaData.properties.presets.minItems);
  assert.deepEqual(INDUSTRY_PRESET_IDS, [
    'fitness_wellness',
    'clinics_rehab',
    'arts_skills',
    'sports_performance',
    'home_local_services',
  ]);
  for (const key of schemaData.$defs.labels.required) {
    assert.equal(typeof presetsData.neutralFallback[key], 'string');
    assert.ok(presetsData.neutralFallback[key].length > 0);
  }
  assert.deepEqual(NEUTRAL_LABELS, presetsData.neutralFallback);

  const termKeys = schemaData.properties.presets.items.properties.terminology.required;
  for (const preset of presetsData.presets) {
    assert.match(preset.id, /^[a-z]+(?:_[a-z]+)*$/);
    assert.ok(dtsSource.includes(`'${preset.id}'`), `missing TS union id ${preset.id}`);
    for (const key of schemaData.$defs.labels.required) {
      assert.equal(typeof preset[key], 'string');
      assert.ok(preset[key].length > 0);
    }
    for (const key of termKeys) {
      assert.equal(typeof preset.terminology[key], 'string');
      assert.ok(preset.terminology[key].length > 0);
    }
  }
});

test('all 5 presets resolve exact labels and terminology in JS codec', () => {
  for (const preset of presetsData.presets) {
    assert.equal(isIndustryPresetId(preset.id), true);
    assert.equal(isIndustryPresetId(`  ${preset.id}\t`), true);
    assert.equal(normalizeIndustryPresetId(` ${preset.id} `), preset.id);
    assert.deepEqual(resolvePresetLabels(preset.id), {
      sectorName: preset.sectorName,
      leadLabel: preset.leadLabel,
      offerLabel: preset.offerLabel,
      bookingLabel: preset.bookingLabel,
    });
    assert.deepEqual(resolveTerminology(preset.id), preset.terminology);
  }
});

test('unknown, blank, and non-string wire IDs fall back cleanly to neutral defaults', () => {
  const neutralTerminology = {
    organization: 'Business',
    member: 'Member',
    customer: 'Customer',
    staff: 'Staff',
    offering: 'Service',
    session: 'Session',
    group: 'Group',
    billingCycle: 'Billing Cycle',
  };

  for (const invalid of [null, undefined, '', '   ', 42, {}, 'unknown_sector', 'FITNESS_WELLNESS']) {
    assert.equal(isIndustryPresetId(invalid), false);
    assert.equal(normalizeIndustryPresetId(invalid), null);
    assert.deepEqual(resolvePresetLabels(invalid), NEUTRAL_LABELS);
    assert.deepEqual(resolveTerminology(invalid), neutralTerminology);
  }
  // Confirm callers receive independent copies rather than mutating cached neutral defaults.
  const copy = resolveTerminology('unknown');
  copy.organization = 'Mutated';
  assert.equal(resolveTerminology('unknown').organization, 'Business');
});

test('Dart codec preserves every canonical wire key, label, and neutral fallback', () => {
  for (const field of ['sectorName', 'leadLabel', 'offerLabel', 'bookingLabel']) {
    assert.ok(
      dartSource.includes(`${field}: '${presetsData.neutralFallback[field]}'`),
      `missing Dart neutral fallback ${field}`,
    );
  }
  for (const preset of presetsData.presets) {
    assert.ok(dartSource.includes(`'${preset.id}'`), `missing Dart key ${preset.id}`);
    assert.ok(
      dartSource.includes(`sectorName: '${preset.sectorName}'`),
      `missing Dart sector ${preset.sectorName}`,
    );
    assert.ok(
      dartSource.includes(`leadLabel: '${preset.leadLabel}'`),
      `missing Dart lead ${preset.leadLabel}`,
    );
    assert.ok(
      dartSource.includes(`offerLabel: '${preset.offerLabel}'`),
      `missing Dart offer ${preset.offerLabel}`,
    );
    assert.ok(
      dartSource.includes(`bookingLabel: '${preset.bookingLabel}'`),
      `missing Dart booking ${preset.bookingLabel}`,
    );
  }
});
