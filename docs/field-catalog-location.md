# Location Field Catalog

This catalog reflects the current live `location` template contract after stream cleanup. It covers every field still requested by `src/templates/locationFields.ts` and rendered directly or indirectly by `src/templates/location.tsx`.

## Standard fields

| Field API name | Label | Type | Multi-value | Localized | Required | Used by | Upload preference | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `id` | Document ID | string | No | No | Optional | template typing only | JSON/API | Built-in document identifier retained in the stream for typed safety. |
| `name` | Location Name | string | No | Yes | Required | `Banner`, `Schema`, `getHeadConfig` | CSV or JSON/API | Core entity field. |
| `address` | Address | address object | No | Yes | Optional | `Locations`, `ContactSection`, `Schema` | CSV or JSON/API | Best uploaded as normal address columns in CSV. |
| `mainPhone` | Main Phone | phone | No | Yes | Optional | `ContactSection`, `Schema` | CSV or JSON/API | Core entity field. |
| `facebookPageUrl` | Facebook Page URL | URL | No | Yes | Optional | `ContactSection`, `Schema` | CSV or JSON/API | Core entity field. |
| `instagramHandle` | Instagram Handle | string | No | Yes | Optional | `ContactSection`, `Schema` | CSV or JSON/API | Core entity field. |
| `description` | Description | string | No | Yes | Optional | `ContentSplitSection`, SEO helpers | CSV or JSON/API | Used as main about copy and meta description fallback. |
| `websiteUrl` | Website URL | URL | No | Yes | Optional | SEO helpers | CSV or JSON/API | Canonical fallback if `landingPageUrl` is missing. |
| `landingPageUrl` | Landing Page URL | URL | No | Yes | Optional | `getHeadConfig`, `Schema` | CSV or JSON/API | Preferred canonical URL. |
| `hours` | Hours | hours object | No | Yes | Optional | `Locations`, `Schema` | JSON/API preferred | Complex structured data. |
| `holidayHours` | Holiday Hours | list of hours objects | Yes | Yes | Optional | `Locations` | JSON/API preferred | Complex structured data. |
| `slug` | Slug | string | No | Yes | Optional | `getPath` | CSV or JSON/API | Preserves current route behavior. |
| `logo` | Logo | complex image | No | Yes | Optional | `Navigation`, `Schema` | JSON/API preferred | Media field. |
| `photoGallery` | Photo Gallery | list of complex images | Yes | Yes | Optional | `Carousel`, `Schema`, OG fallback | JSON/API preferred | Media field. |
| `emails` | Emails | list of strings | Yes | Yes | Optional | `ContactSection`, `Schema` | JSON/API preferred | Multi-value contact field. |
| `yextDisplayCoordinate` | Display Coordinate | coordinate object | No | Yes | Optional | `Schema` | Derived | Usually produced by geocoding rather than seeded directly. |

## Custom fields

| Field API name | Label | Type | Multi-value | Localized | Required | Used by | Upload preference | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `c_backgroundColor` | Background Color | option | No | No | Optional | `PageLayout` | CSV or JSON/API | Existing custom field already present in repo config. |
| `c_sectionTitle4` | Contact Section Title | string | No | Yes | Optional | `Locations` | CSV or JSON/API | Location contact section heading. |
| `c_sectionDescription4` | Contact Section Description | multiline string | No | Yes | Optional | `Locations` | CSV or JSON/API | Intro copy above hours and map. |
| `c_registrationCode` | Registration Code | string | No | No | Optional | `ContactSection`, `Schema` | CSV or JSON/API | Primary profile only. |
| `c_vatNumber` | VAT Number | string | No | No | Optional | `ContactSection`, `Schema` | CSV or JSON/API | Primary profile only. |
| `c_heroImage` | Hero Image | complex image | No | Yes | Optional | `Banner`, OG fallback | JSON/API preferred | Hero/LCP media. |
| `c_description2` | About Description 2 | multiline string | No | Yes | Optional | `ContentSplitSection` | CSV or JSON/API | Secondary about paragraph. |
| `c_aboutTitle` | About Section Title | string | No | Yes | Optional | `ContentSplitSection` | CSV or JSON/API | Main about heading. |
| `c_aboutPhoto` | About Section Image | complex image | No | Yes | Optional | `ContentSplitSection` | JSON/API preferred | Media field. |
| `c_featuredServiceItems` | Featured Service Items | list of struct | Yes | Yes | Optional | `Services`, `Schema` | JSON/API only | Embedded cards with price, media, rich text, and file download. |
| `c_simpleServicesproductsList` | Service Accordion Items | list of struct | Yes | Yes | Optional | `What` | JSON/API only | Embedded accordion items. |
| `c_primaryCta` | Primary CTA | struct | No | Yes | Optional | `Banner` | JSON/API only | Uses `label`, `text`, `linkType`, `url`, `phone`, `email`. |
| `c_heroSlogan` | Hero Slogan | string | No | Yes | Optional | `Banner` | CSV or JSON/API | Main hero heading. |
| `c_heroDescription` | Hero Description | multiline string | No | Yes | Optional | `Banner`, SEO fallback | CSV or JSON/API | Secondary hero copy and description fallback. |
| `c_privacyPolicy` | Privacy Policy | richTextV2 | No | Yes | Optional | `Footer` | JSON/API only | Displayed in the privacy modal. |
| `c_mapIframe` | Map Embed Markup | richTextV2 | No | Yes | Optional | `Locations` | JSON/API only | Current implementation expects raw iframe markup in the first text node. |
| `c_faqTitle` | FAQ Section Title | string | No | Yes | Optional | `Faqs` | CSV or JSON/API | FAQ section heading. |
| `c_faqList` | FAQ Items | list of struct | Yes | Yes | Optional | `Faqs`, `Schema` | JSON/API only | Embedded FAQs with answer, rich text support, and optional PDF. |

## Custom nested field shapes

### `c_primaryCta`

```json
{
  "label": "Küsi pakkumist",
  "text": "Küsi pakkumist",
  "linkType": "URL",
  "url": "#kontakt",
  "phone": "",
  "email": ""
}
```

### `c_featuredServiceItems[]`

```json
{
  "name": "Hööveldatud laudis",
  "description": "Short summary",
  "price": {
    "value": 89.5,
    "currency": "EUR",
    "currencyCode": "EUR"
  },
  "photoGallery": [],
  "c_serviceDetailedDescription": {
    "json": {}
  },
  "c_mainServicePhoto": {},
  "c_documentUpload": {}
}
```

### `c_simpleServicesproductsList[]`

```json
{
  "name": "Projekteerimisabi",
  "description": "Primary line",
  "c_description2": "Secondary line"
}
```

### `c_faqList[]`

```json
{
  "name": "Question",
  "c_faqContent": "Short answer",
  "c_descriptionList": {
    "json": {}
  },
  "c_pDFFile": {}
}
```

## Notes

- No additional related entities are required by the current template. Services and FAQs are embedded custom list fields on the `location` entity.
- The previous stream requested older custom fields from retired sections. Those fields were intentionally excluded from this package because they are not part of the current rendered page contract.
