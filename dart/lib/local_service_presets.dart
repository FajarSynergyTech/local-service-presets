/// Zero-dependency Dart codec for canonical local service business presets.
enum LocalServicePreset {
  fitnessWellness('fitness_wellness'),
  clinicsRehab('clinics_rehab'),
  artsSkills('arts_skills'),
  sportsPerformance('sports_performance'),
  homeLocalServices('home_local_services');

  const LocalServicePreset(this.wireKey);

  /// Stable snake_case identifier synchronized with `presets.json`.
  final String wireKey;

  static LocalServicePreset? fromWire(Object? raw) {
    if (raw is! String) return null;
    final trimmed = raw.trim();
    for (final preset in LocalServicePreset.values) {
      if (preset.wireKey == trimmed) return preset;
    }
    return null;
  }
}

class LocalServiceLabels {
  const LocalServiceLabels({
    required this.sectorName,
    required this.leadLabel,
    required this.offerLabel,
    required this.bookingLabel,
  });

  final String sectorName;
  final String leadLabel;
  final String offerLabel;
  final String bookingLabel;

  static const LocalServiceLabels neutral = LocalServiceLabels(
    sectorName: 'Local Services',
    leadLabel: 'Enquiries',
    offerLabel: 'Offers',
    bookingLabel: 'Bookings',
  );

  static LocalServiceLabels resolve(Object? rawWireKey) {
    return switch (LocalServicePreset.fromWire(rawWireKey)) {
      LocalServicePreset.fitnessWellness => const LocalServiceLabels(
          sectorName: 'Wellness & Fitness',
          leadLabel: 'Trial Enquiries',
          offerLabel: 'Membership Offers',
          bookingLabel: 'Class Bookings',
        ),
      LocalServicePreset.clinicsRehab => const LocalServiceLabels(
          sectorName: 'Clinics & Rehab',
          leadLabel: 'Patient Enquiries',
          offerLabel: 'Consultation Packages',
          bookingLabel: 'Appointments',
        ),
      LocalServicePreset.artsSkills => const LocalServiceLabels(
          sectorName: 'Arts & Skills',
          leadLabel: 'Learner Enquiries',
          offerLabel: 'Batch & Workshop Offers',
          bookingLabel: 'Trial Sessions',
        ),
      LocalServicePreset.sportsPerformance => const LocalServiceLabels(
          sectorName: 'Sports Centers',
          leadLabel: 'Athlete Enquiries',
          offerLabel: 'Camp & Batch Offers',
          bookingLabel: 'Trial Assessments',
        ),
      LocalServicePreset.homeLocalServices => const LocalServiceLabels(
          sectorName: 'Home & Interiors',
          leadLabel: 'Project Enquiries',
          offerLabel: 'Seasonal Packages',
          bookingLabel: 'Site Visits',
        ),
      null => neutral,
    };
  }
}
