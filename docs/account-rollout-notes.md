# Account Rollout Notes

## Reusable across accounts

- The location template code and stream field contract.
- The custom field types in `platform-config/c/km/field-type/`.
- The custom field definitions in `platform-config/c/km/field/`.
- The `location.default` eligibility update and the Pages-oriented `field-presentation` sections.
- The field catalog, stream map, and upload notes in `docs/`.

## Account-specific inputs

- `YEXT_PUBLIC_LOCATION_ENTITY_ID`
- `YEXT_PUBLIC_LOCATION_LOCALE_CODE`
- The location entity IDs used for seeding
- The referenced `ce_service` and `faq` entity IDs
- Brand copy, media URLs, contact data, and map embed markup
- Domain values for `websiteUrl` and `landingPageUrl`
- Any account-specific application or app-install prerequisites that control field eligibility rollout

## Delivery strategy for future automation

- Separate config delivery from content delivery.
- Deliver field types, fields, eligibility, and presentation first as one reusable config package.
- Seed example entities second as a different step so demo content can be skipped or swapped per account.
- Parameterize:
  - account identifier
  - locale code
  - location entity ID
  - public URLs
  - media asset URLs
  - registration and VAT values
  - whether to seed demo content at all

## App-specific eligibility assumptions

- This package currently updates `location.default`, which is safe when the target accounts use the standard `location` field eligibility group.
- If the target application installs or expects a separate eligibility group overlay, automation should detect that first and patch the correct group instead of blindly appending to `location.default`.
- Keep the reusable field/type resources application-agnostic; only the eligibility attachment step should be app-aware.

## Recommended automation boundary

- Step 1: apply reusable platform-config resources.
- Step 2: attach the fields to the correct location eligibility group for the account/application.
- Step 3: optionally seed demo entities from `seed/02-entities-json/location-main.json` with account-specific substitutions.
- Step 3a: seed `ce_service` entities.
- Step 3b: seed `faq` entities.
- Step 4: update Pages env vars or deployment inputs separately from Knowledge Graph content delivery.
