export interface YextImage {
  url: string;
  width?: number;
  height?: number;
  alternateText?: string;
}

export interface YextImageField {
  image?: YextImage;
  url?: string;
  altText?: string;
}

export interface YextFileField {
  url?: string;
  sourceUrl?: string;
}

export type YextLinkType = "URL" | "Phone" | "Email";

export interface YextLinkField {
  linkType?: YextLinkType;
  url?: string;
  phone?: string;
  email?: string;
}

export interface YextCtaField extends YextLinkField {
  label?: string;
  text?: string;
}

export interface YextAddress {
  line1: string;
  line2?: string;
  city: string;
  region?: string;
  postalCode: string;
  localizedCountryName: string;
  countryCode?: string;
}

export interface YextCoordinate {
  latitude: number;
  longitude: number;
}

export interface OpenInterval {
  start: string;
  end: string;
}

export interface HoursDay {
  isClosed?: boolean;
  openIntervals?: OpenInterval[];
}

export interface HoursWeek {
  monday?: HoursDay;
  tuesday?: HoursDay;
  wednesday?: HoursDay;
  thursday?: HoursDay;
  friday?: HoursDay;
  saturday?: HoursDay;
  sunday?: HoursDay;
}

export interface HolidayHour {
  date?: string;
  isClosed?: boolean;
  openIntervals?: OpenInterval[];
  name?: string;
  holidayName?: string;
}

export interface RichTextNode {
  type?: string;
  tag?: string;
  text?: string;
  format?: number | string;
  url?: string;
  children?: RichTextNode[];
  [key: string]: unknown;
}

export interface RichTextV2 {
  json?: {
    root?: RichTextNode;
  };
  html?: string;
}

export interface FaqItem {
  name: string;
  c_faqContent?: string;
  c_descriptionList?: RichTextV2;
  c_pDFFile?: YextFileField;
}

export interface FeaturedServiceItem {
  name: string;
  description?: string;
  price?: {
    value?: number | string;
    currency?: string;
    currencyCode?: string;
  };
  photoGallery?: YextImageField[];
  c_serviceDetailedDescription?: RichTextV2 | string;
  c_mainServicePhoto?: YextImageField;
  c_documentUpload?: YextFileField;
  c_currency?: string;
}

export interface SimpleServiceItem {
  name: string;
  description?: string;
  c_description2?: string;
}

export interface LocationDocument {
  id: string;
  uid?: string;
  meta?: Record<string, unknown>;
  name: string;
  slug?: string;
  description?: string;
  websiteUrl?: string;
  landingPageUrl?: string;
  address?: YextAddress;
  mainPhone?: string;
  mobilePhone?: string;
  facebookPageUrl?: string;
  instagramHandle?: string;
  emails?: string[];
  logo?: YextImageField;
  hours?: HoursWeek;
  holidayHours?: HolidayHour[];
  photoGallery?: YextImageField[];
  paymentOptions?: string[];
  yextDisplayCoordinate?: YextCoordinate;
  c_backgroundColor?: string;
  c_sectionTitle4?: string;
  c_sectionDescription4?: string;
  c_registrationCode?: string;
  c_vatNumber?: string;
  c_heroImage?: YextImageField;
  c_description2?: string;
  c_aboutTitle?: string;
  c_aboutPhoto?: YextImageField;
  c_callToActionButton?: string;
  c_callToActionButtonLink?: YextLinkField;
  c_aboutTitle2?: string;
  c_aboutDescription2?: string;
  c_callToActionButton2?: string;
  c_callToActionButtonLink2?: YextLinkField;
  c_aboutPhoto2?: YextImageField;
  c_aboutTitle3?: string;
  c_aboutDescription3?: string;
  c_callToActionButton3?: string;
  c_callToActionButtonLink3?: YextLinkField;
  c_aboutPhoto3?: YextImageField;
  c_menuPDF?: YextFileField;
  c_aboutTitle4?: string;
  c_aboutDescription4?: string;
  c_callToActionButton4?: string;
  c_callToActionButtonLink4?: YextLinkField;
  c_aboutPhoto4?: YextImageField;
  c_featuredServiceItems?: FeaturedServiceItem[];
  c_simpleServicesproductsList?: SimpleServiceItem[];
  c_heroButton?: string;
  c_primaryCta?: YextCtaField;
  c_heroSlogan?: string;
  c_heroDescription?: string;
  c_privacyPolicy?: RichTextV2;
  c_mapIframe?: RichTextV2;
  c_faqTitle?: string;
  c_faqList?: FaqItem[];
}
