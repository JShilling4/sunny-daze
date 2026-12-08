export interface ServicePhone {
  name: string;
  tel: string;
  display: string;
}

export interface SocialMediaLink {
  name: string;
  url: string;
}

export const servicePhones: readonly ServicePhone[] = [
  {
    name: "Sunny Daze Tanning",
    tel: "+12197644000",
    display: "(219) 764-4000",
  },
];

export function servicePhoneHref(phone: ServicePhone): string {
  return `tel:${phone.tel}`;
}

export function firstServicePhone(): ServicePhone | undefined {
  return servicePhones[0];
}

/** Main office and billing inquiries (distinct from field service lines above). */
export const officeBillingPhone: ServicePhone | null = null;

export const companyName = "Sunny Daze Tanning" as const;

export const companySiteUrl = "" as const;

export const companyTagline = "A tanning salon in Portage, Indiana." as const;

export const companyDescription =
  "Sunny Daze is a tanning salon in Portage, Indiana, with lay-down and stand-up beds, VersaSpa spray tanning, and red light therapy." as const;

/** Set when the client provides a public email. Empty hides mailto links. */
export const companyEmail = "Sunnydtanning2@yahoo.com" as const;

export interface CompanyAddress {
  streetLine1: string;
  city: string;
  state: string;
  postalCode: string;
}

export const companyAddress = {
  streetLine1: "6339 Central Ave",
  city: "Portage",
  state: "IN",
  postalCode: "46368",
} as const satisfies CompanyAddress;

export const companyAddressLines = [
  companyAddress.streetLine1,
  `${companyAddress.city}, ${companyAddress.state} ${companyAddress.postalCode}`,
] as const;

export const companyAddressSingleLine =
  `${companyAddress.streetLine1}, ${companyAddress.city}, ${companyAddress.state} ${companyAddress.postalCode}` as const;

export const companyAddressMapsUrl =
  "https://www.google.com/maps/search/?api=1&query=6339+Central+Ave+Portage+IN+46368" as const;

export interface CompanyHour {
  days: string;
  hours: string;
  lastTan: string;
}

export const companyHours: readonly CompanyHour[] = [
  {
    days: "Monday–Friday",
    hours: "9:00 a.m.–7:00 p.m.",
    lastTan: "6:45 p.m.",
  },
  {
    days: "Saturday",
    hours: "9:00 a.m.–4:00 p.m.",
    lastTan: "3:45 p.m.",
  },
  {
    days: "Sunday",
    hours: "10:00 a.m.–3:00 p.m.",
    lastTan: "2:45 p.m.",
  },
];

export const companyOpeningHours = [
  {
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "19:00",
  },
  { dayOfWeek: ["Saturday"], opens: "09:00", closes: "16:00" },
  { dayOfWeek: ["Sunday"], opens: "10:00", closes: "15:00" },
] as const;

export const googleReviewUrl = "" as const;

export const googleReviewRating = 0 as const;

export const googleReviewCountLabel = "" as const;

export const thumbtackProfileUrl = "" as const;

export const thumbtackReviewRating = 0 as const;

export const thumbtackReviewCountLabel = "" as const;

export const yelpProfileUrl = "" as const;

export const yelpReviewRating = 0 as const;

export const yelpReviewCountLabel = "" as const;

export const bbbProfileUrl = "" as const;

export const bbbHorizontalSealUrl = "" as const;

export const bbbSealAlt = "" as const;

export const nfraHomeUrl = "" as const;

export const nfraLogoUrl = "" as const;

export const nfraLogoAlt = "" as const;

export const socialMedia: readonly SocialMediaLink[] = [
  {
    name: "Instagram",
    url: "https://www.instagram.com/sunny.daze.tanning",
  },
];
