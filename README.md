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

## Usage

```js
import { resolvePresetLabels, resolveTerminology } from '@fajarsynergytech/local-service-presets';

resolvePresetLabels('fitness_wellness');
// { sectorName: 'Wellness & Fitness', leadLabel: 'Trial Enquiries', ... }

resolveTerminology('unknown');
// { organization: 'Business', member: 'Member', ... }
```

## Testing

```bash
npm test
```

## License

MIT
