# Location Upload Notes

`seed/03-entity-upload-csv/location-upload.csv` is intentionally limited to flat, admin-friendly values that map cleanly in Entity Upload.

## Included in CSV

- `name`
- address parts:
- `address.line1`
- `address.city`
- `address.region`
- `address.postalCode`
- `address.countryCode`
- `mainPhone`
- `websiteUrl`
- `landingPageUrl`
- `slug`
- `facebookPageUrl`
- `instagramHandle`
- `description`
- `c_aboutTitle`
- `c_description2`
- `c_heroSlogan`
- `c_heroDescription`
- `c_sectionTitle4`
- `c_sectionDescription4`
- `c_registrationCode`
- `c_vatNumber`
- `c_faqTitle`
- `c_backgroundColor`

## Excluded because JSON/API is better

- `hours`
- `emails`
- `logo`
- `photoGallery`
- `yextDisplayCoordinate`
- `c_heroImage`
- `c_aboutPhoto`
- `c_featuredServiceItems`
- `c_privacyPolicy`
- `c_mapIframe`
- `c_faqList`

These fields are structured, repeating, rich text, or media-heavy. Flattening them into CSV would either lose data fidelity or create misleading upload guidance.

`yextDisplayCoordinate` is also excluded because it is typically derived from geocoding instead of being maintained as manual flat upload content.

## Entity ID and references

- The example CSV uses one `Entity ID` value: `location-arodelia-demo`.
- The current location template now requires separate referenced entities for:
  - `c_featuredServiceItems` -> `ce_service`
  - `c_faqList` -> `faq`
- If you seed multiple locales, keep the same entity ID and upload locale-specific profiles separately.
