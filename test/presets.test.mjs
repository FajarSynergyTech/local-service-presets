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
const dartSource = readFileSync(
  new URL('../dart/lib/local_service_presets.dart', import.meta.url),
  'utf8',
);

test('canonical presets satisfy structural schema rules', () => {
  assert.equal(presetsData.schemaVersion, 1);
  assert.equal(presetsData.presets.length, 5);
  assert.deepEqual(INDUSTRY_PRESET_IDS, [
    'fitness_wellness',
    'clinics_rehab',
    'arts_skills',
    'sports_performance',
    'home_local_services',
  ]);
  for (const preset of presetsData.presets) {
    assert.match(preset.id, /^[a-z]+(?:_[a-z]+)*$/);
    for (const key of ['sectorName', 'leadLabel', 'offerLabel', 'bookingLabel']) {
      assert.equal(typeof preset[key], 'string');
      assert.ok(preset[key].length > 0);
    }
    for (const key of [
      'organization',
      'member',
      'customer',
      'staff',
      'offering',
      'session',
      'group',
      'billingCycle',
    ]) {
      assert.equal(typeof preset.terminology[key], 'string');
      assert.ok(preset.terminology[key].length > 0);
    }
  }
});

test('wire-key normalization and neutral fallback work identically', () => {
  assert.equal(isIndustryPresetId('fitness_wellness'), true);
  assert.equal(isIndustryPresetId(' clinics_rehab '), true);
  assert.equal(isIndustryPresetId('unknown_sector'), false);
  assert.equal(normalizeIndustryPresetId(null), null);
  assert.deepEqual(resolvePresetLabels('unknown_sector'), NEUTRAL_LABELS);
  assert.equal(resolvePresetLabels('home_local_services').bookingLabel, 'Site Visits');
  assert.equal(resolveTerminology('unknown').organization, 'Business');
  assert.equal(resolveTerminology('clinics_rehab').member, 'Patient');
});

test('Dart codec preserves every canonical wire key and label', () => {
  for (const preset of presetsData.presets) {
    assert.ok(dartSource.includes(`'${preset.id}'`), `missing Dart key ${preset.id}`);
    assert.ok(
      dartSource.includes(`'${preset.sectorName}'`),
      `missing Dart sector ${preset.sectorName}`,
    );
    assert.ok(dartSource.includes(`'${preset.leadLabel}'`), `missing Dart lead ${preset.leadLabel}`);
    assert.ok(
      dartSource.includes(`'${preset.bookingLabel}'`),
      `missing Dart booking ${preset.bookingLabel}`,
    );
  }
});
