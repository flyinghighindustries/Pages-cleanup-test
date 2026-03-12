import type { LocationDocument } from "../types/yext";

export interface LocationPageData {
  about: {
    title?: string;
    paragraphs: Array<string | undefined>;
    image: LocationDocument["c_aboutPhoto"];
  };
  banner: {
    image: LocationDocument["c_heroImage"];
    primaryCta: LocationDocument["c_primaryCta"];
    slogan?: string;
    description?: string;
  };
  contact: {
    address: LocationDocument["address"];
    phone?: string;
    emails?: string[];
    vatNumber?: string;
    registrationCode?: string;
    facebookPageUrl?: string;
    instagramHandle?: string;
  };
  faq: {
    title?: string;
    items?: LocationDocument["c_faqList"];
  };
  locations: {
    address: LocationDocument["address"];
    title?: string;
    description?: string;
    hours: LocationDocument["hours"];
    holidayHours: LocationDocument["holidayHours"];
    mapIframe: LocationDocument["c_mapIframe"];
  };
  media: {
    photoGallery: LocationDocument["photoGallery"];
  };
  services: {
    featuredItems: LocationDocument["c_featuredServiceItems"];
    simpleItems: LocationDocument["c_simpleServicesproductsList"];
  };
}

export function buildLocationPageData(document: LocationDocument): LocationPageData {
  return {
    about: {
      title: document.c_aboutTitle,
      paragraphs: [document.description, document.c_description2],
      image: document.c_aboutPhoto,
    },
    banner: {
      image: document.c_heroImage,
      primaryCta: document.c_primaryCta,
      slogan: document.c_heroSlogan,
      description: document.c_heroDescription,
    },
    contact: {
      address: document.address,
      phone: document.mainPhone,
      emails: document.emails,
      vatNumber: document.c_vatNumber,
      registrationCode: document.c_registrationCode,
      facebookPageUrl: document.facebookPageUrl,
      instagramHandle: document.instagramHandle,
    },
    faq: {
      title: document.c_faqTitle,
      items: document.c_faqList,
    },
    locations: {
      address: document.address,
      title: document.c_sectionTitle4,
      description: document.c_sectionDescription4,
      hours: document.hours,
      holidayHours: document.holidayHours,
      mapIframe: document.c_mapIframe,
    },
    media: {
      photoGallery: document.photoGallery,
    },
    services: {
      featuredItems: document.c_featuredServiceItems,
      simpleItems: document.c_simpleServicesproductsList,
    },
  };
}
