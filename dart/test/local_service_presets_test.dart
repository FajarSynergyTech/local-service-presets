import '../lib/local_service_presets.dart';

void _expectEqual(Object? actual, Object? expected, String label) {
  if (actual != expected) {
    throw StateError('$label: expected <$expected>, got <$actual>');
  }
}

void main() {
  const expected = <String, ({String sector, String lead, String offer, String booking})>{
    'fitness_wellness': (
      sector: 'Wellness & Fitness',
      lead: 'Trial Enquiries',
      offer: 'Membership Offers',
      booking: 'Class Bookings',
    ),
    'clinics_rehab': (
      sector: 'Clinics & Rehab',
      lead: 'Patient Enquiries',
      offer: 'Consultation Packages',
      booking: 'Appointments',
    ),
    'arts_skills': (
      sector: 'Arts & Skills',
      lead: 'Learner Enquiries',
      offer: 'Batch & Workshop Offers',
      booking: 'Trial Sessions',
    ),
    'sports_performance': (
      sector: 'Sports Centers',
      lead: 'Athlete Enquiries',
      offer: 'Camp & Batch Offers',
      booking: 'Trial Assessments',
    ),
    'home_local_services': (
      sector: 'Home & Interiors',
      lead: 'Project Enquiries',
      offer: 'Seasonal Packages',
      booking: 'Site Visits',
    ),
  };

  _expectEqual(LocalServicePreset.values.length, 5, 'preset count');
  for (final entry in expected.entries) {
    final parsed = LocalServicePreset.fromWire('  ${entry.key} ');
    _expectEqual(parsed?.wireKey, entry.key, 'fromWire(${entry.key})');
    final labels = LocalServiceLabels.resolve(entry.key);
    _expectEqual(labels.sectorName, entry.value.sector, '${entry.key}.sectorName');
    _expectEqual(labels.leadLabel, entry.value.lead, '${entry.key}.leadLabel');
    _expectEqual(labels.offerLabel, entry.value.offer, '${entry.key}.offerLabel');
    _expectEqual(labels.bookingLabel, entry.value.booking, '${entry.key}.bookingLabel');
  }

  for (final invalid in <Object?>[null, '', '   ', 123, 'unknown_sector', 'FITNESS_WELLNESS']) {
    _expectEqual(LocalServicePreset.fromWire(invalid), null, 'fromWire($invalid)');
    final labels = LocalServiceLabels.resolve(invalid);
    _expectEqual(labels.sectorName, 'Local Services', 'neutral($invalid).sectorName');
    _expectEqual(labels.leadLabel, 'Enquiries', 'neutral($invalid).leadLabel');
    _expectEqual(labels.offerLabel, 'Offers', 'neutral($invalid).offerLabel');
    _expectEqual(labels.bookingLabel, 'Bookings', 'neutral($invalid).bookingLabel');
  }

  // Verify operations-platform neutral fallback pattern for home_local_services.
  final mappedToNeutral = switch (LocalServicePreset.fromWire('home_local_services')) {
    LocalServicePreset.homeLocalServices => LocalServiceLabels.neutral,
    final other => LocalServiceLabels.resolve(other?.wireKey),
  };
  _expectEqual(mappedToNeutral.sectorName, 'Local Services', 'home fallback sector');
  _expectEqual(mappedToNeutral.bookingLabel, 'Bookings', 'home fallback booking');
}
