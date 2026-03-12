# Deployment Checklist

## Commit to GitHub

- Commit the current Pages code, including the updated `src/templates/location.tsx`, `src/templates/locationFields.ts`, and the new docs and seed files.
- Commit the new platform-config resources under `platform-config/c/km/field/**`, `platform-config/c/km/field-type/**`, and the updated eligibility/presentation files under `platform-config/ce/km/**`.

## Safest order of operations

1. Apply platform-config first.
2. Verify the custom field types, custom fields, and `location.default` eligibility group are present in the target account.
3. Confirm the `Location` field presentation shows the new Pages sections and embedded list fields.
4. Upload content after config is live.
5. Set the Pages environment variables used by the template:
   - `YEXT_PUBLIC_LOCATION_ENTITY_ID`
   - `YEXT_PUBLIC_LOCATION_LOCALE_CODE`
6. Push to GitHub and deploy the Pages site.
7. Verify live preview and production render against the seeded location entity.

## Content upload order

- Use `seed/02-entities-json/location-main.json` for the fastest full-fidelity sandbox seed.
- Upload referenced service entities from `seed/02-entities-json/services.json` and `seed/02-entities-json/services-2.json`.
- Upload referenced FAQs from `seed/02-entities-json/faqs.json` and `seed/02-entities-json/faqs-2.json`.
- Use `seed/03-entity-upload-csv/location-upload.csv` only for the flat scalar subset.
- Upload JSON/API-only fields after the CSV if you choose a mixed workflow.

## Repo-specific checks

- `config.yaml` is already aligned with `package.json`:
  - build command: `npm run build`
  - live preview command: `npm run studio`
- The location template expects one `location` entity plus referenced `ce_service` and `faq` entities.
- The map embed is currently stored in `c_mapIframe` as rich text and rendered from the first text node, so paste/embed content should be kept as raw iframe markup text in that field.

## After deploy

- Verify canonical tags resolve from `landingPageUrl` or `websiteUrl`.
- Verify the locale configured in `YEXT_PUBLIC_LOCATION_LOCALE_CODE` matches the seeded entity profile.
- Verify image-heavy fields (`logo`, `photoGallery`, `c_heroImage`, `c_aboutPhoto`, and embedded service photos) are populated; the page will still render without them, but the visual output will be noticeably incomplete.
