# local-service-presets

Canonical JSON dataset, JSON Schema, and zero-dependency TypeScript/JavaScript and Dart codecs for local service business presets and neutral fallback terminology.

Maintained by [Fajar Synergy Tech](https://fajarsynergytech.com) under the MIT License.

## Included presets

| Wire ID | Sector | Lead label | Offer label | Booking label |
| --- | --- | --- | --- | --- |
| `fitness_wellness` | Wellness & Fitness | Trial Enquiries | Membership Offers | Class Bookings |
| `clinics_rehab` | Clinics & Rehab | Patient Enquiries | Consultation Packages | Appointments |
| `arts_skills` | Arts & Skills | Learner Enquiries | Batch & Workshop Offers | Trial Sessions |
| `sports_performance` | Sports Centers | Athlete Enquiries | Camp & Batch Offers | Trial Assessments |
| `home_local_services` | Home & Interiors | Project Enquiries | Seasonal Packages | Site Visits |

Unknown or unset identifiers resolve cleanly to `Local Services` / `Enquiries` / `Offers` / `Bookings`.

## Neutral fallback for operations platforms

All five wire IDs are part of the canonical schema. Operations platforms that only model the first four vertical presets (`fitness_wellness`, `clinics_rehab`, `arts_skills`, `sports_performance`) may intentionally map `home_local_services` to neutral fallback labels (`Local Services` / `Enquiries` / `Offers` / `Bookings`) and neutral terminology defaults rather than rejecting persisted records or failing deserialization. Consuming platforms may also layer sparse workspace overrides over the default terminology map when their domain wording differs.

## Usage

### JavaScript / TypeScript

```js
import { resolvePresetLabels, resolveTerminology } from '@fajarsynergytech/local-service-presets';

resolvePresetLabels('fitness_wellness');
// { sectorName: 'Wellness & Fitness', leadLabel: 'Trial Enquiries', ... }

resolveTerminology('unknown');
// { organization: 'Business', member: 'Member', ... }
```

### Dart

```dart
import 'package:local_service_presets/local_service_presets.dart'; // or dart/lib/local_service_presets.dart

final preset = LocalServicePreset.fromWire('home_local_services');
final labels = LocalServiceLabels.resolve('unknown_sector'); // LocalServiceLabels.neutral
```

## Testing

```bash
npm test
```

## License

MIT
