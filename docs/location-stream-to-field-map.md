# Location Stream to Field Map

This map reflects the current `src/templates/location.tsx` implementation and the aligned `LOCATION_STREAM_FIELDS` list in `src/templates/locationFields.ts`.

| Stream field | Standard/custom | Rendered in | Platform-config resource | Upload guidance |
| --- | --- | --- | --- | --- |
| `id` | Standard | Template document identity only | Built-in | JSON/API |
| `name` | Standard | `Banner`, `Schema`, `getHeadConfig` | Built-in | CSV or JSON/API |
| `address` | Standard | `Locations`, `ContactSection`, `Schema` | Built-in | CSV or JSON/API |
| `mainPhone` | Standard | `ContactSection`, `Schema` | Built-in | CSV or JSON/API |
| `facebookPageUrl` | Standard | `ContactSection`, `Schema` | Built-in | CSV or JSON/API |
| `instagramHandle` | Standard | `ContactSection`, `Schema` | Built-in | CSV or JSON/API |
| `description` | Standard | `ContentSplitSection`, SEO helpers | Built-in | CSV or JSON/API |
| `websiteUrl` | Standard | Canonical/OG fallback | Built-in | CSV or JSON/API |
| `landingPageUrl` | Standard | Canonical/OG preferred URL | Built-in | CSV or JSON/API |
| `hours` | Standard | `Locations`, `Schema` | Built-in | JSON/API preferred |
| `holidayHours` | Standard | `Locations` | Built-in | JSON/API preferred |
| `slug` | Standard | `getPath` | Built-in | CSV or JSON/API |
| `logo` | Standard | `Navigation`, `Schema` | Built-in | JSON/API preferred |
| `photoGallery` | Standard | `Carousel`, `Schema`, OG image fallback | Built-in | JSON/API preferred |
| `emails` | Standard | `ContactSection`, `Schema` | Built-in | JSON/API preferred |
| `yextDisplayCoordinate` | Standard | `Schema` | Built-in | Derived from geocoding |
| `c_backgroundColor` | Custom | `PageLayout` CSS theme | `platform-config/c/km/field/backgroundColor.json` | CSV or JSON/API |
| `c_sectionTitle4` | Custom | `Locations` | `platform-config/c/km/field/sectionTitle4.json` | CSV or JSON/API |
| `c_sectionDescription4` | Custom | `Locations` | `platform-config/c/km/field/sectionDescription4.json` | CSV or JSON/API |
| `c_registrationCode` | Custom | `ContactSection`, `Schema` | `platform-config/c/km/field/registrationCode.json` | CSV or JSON/API |
| `c_vatNumber` | Custom | `ContactSection`, `Schema` | `platform-config/c/km/field/vatNumber.json` | CSV or JSON/API |
| `c_heroImage` | Custom | `Banner`, OG fallback | `platform-config/c/km/field/heroImage.json` | JSON/API preferred |
| `c_description2` | Custom | `ContentSplitSection` | `platform-config/c/km/field/description2.json` | CSV or JSON/API |
| `c_aboutTitle` | Custom | `ContentSplitSection` | `platform-config/c/km/field/aboutTitle.json` | CSV or JSON/API |
| `c_aboutPhoto` | Custom | `ContentSplitSection` | `platform-config/c/km/field/aboutPhoto.json` | JSON/API preferred |
| `c_featuredServiceItems.name` | Custom nested | `Services`, `Schema` | `platform-config/c/km/field/featuredServiceItems.json` via `pagesFeaturedServiceItem` | JSON/API only |
| `c_featuredServiceItems.price` | Custom nested | `Services`, `Schema` | `platform-config/c/km/field/featuredServiceItems.json` via `pagesPrice` | JSON/API only |
| `c_featuredServiceItems.description` | Custom nested | `Services`, `Schema` | `platform-config/c/km/field/featuredServiceItems.json` | JSON/API only |
| `c_featuredServiceItems.photoGallery` | Custom nested | `Services`, `Schema` | `platform-config/c/km/field/featuredServiceItems.json` | JSON/API only |
| `c_featuredServiceItems.c_serviceDetailedDescription` | Custom nested | `Services`, `Schema` | `platform-config/c/km/field/featuredServiceItems.json` | JSON/API only |
| `c_featuredServiceItems.c_mainServicePhoto` | Custom nested | `Services`, `Schema` | `platform-config/c/km/field/featuredServiceItems.json` | JSON/API only |
| `c_featuredServiceItems.c_documentUpload` | Custom nested | `Services`, `Schema` | `platform-config/c/km/field/featuredServiceItems.json` | JSON/API only |
| `c_simpleServicesproductsList.name` | Custom nested | `What` | `platform-config/c/km/field/simpleServicesproductsList.json` via `pagesSimpleServiceItem` | JSON/API only |
| `c_simpleServicesproductsList.description` | Custom nested | `What` | `platform-config/c/km/field/simpleServicesproductsList.json` | JSON/API only |
| `c_simpleServicesproductsList.c_description2` | Custom nested | `What` | `platform-config/c/km/field/simpleServicesproductsList.json` | JSON/API only |
| `c_primaryCta` | Custom | `Banner` | `platform-config/c/km/field/primaryCta.json` via `pagesCta` | JSON/API only |
| `c_heroSlogan` | Custom | `Banner`, SEO title context | `platform-config/c/km/field/heroSlogan.json` | CSV or JSON/API |
| `c_heroDescription` | Custom | `Banner`, SEO description fallback | `platform-config/c/km/field/heroDescription.json` | CSV or JSON/API |
| `c_privacyPolicy` | Custom | `Footer` modal | `platform-config/c/km/field/privacyPolicy.json` | JSON/API only |
| `c_mapIframe` | Custom | `Locations` | `platform-config/c/km/field/mapIframe.json` | JSON/API only |
| `c_faqTitle` | Custom | `Faqs` | `platform-config/c/km/field/faqTitle.json` | CSV or JSON/API |
| `c_faqList.name` | Custom nested | `Faqs`, `Schema` | `platform-config/c/km/field/faqList.json` via `pagesFaqItem` | JSON/API only |
| `c_faqList.c_faqContent` | Custom nested | `Faqs`, `Schema` | `platform-config/c/km/field/faqList.json` | JSON/API only |
| `c_faqList.c_descriptionList` | Custom nested | `Faqs` | `platform-config/c/km/field/faqList.json` | JSON/API only |
| `c_faqList.c_pDFFile` | Custom nested | `Faqs` | `platform-config/c/km/field/faqList.json` | JSON/API only |

## Removed from the stream

The prior stream still requested older fields from retired sections, including `c_callToActionButton*`, `c_aboutTitle2-4`, `c_aboutDescription2-4`, `c_aboutPhoto2-4`, `c_menuPDF`, and `c_heroButton`. Those are not used by the current location template or its rendered components, so they were removed from `LOCATION_STREAM_FIELDS` instead of being carried into the delivery package.
