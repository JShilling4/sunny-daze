export interface ServicePhone {
  name: string;
  tel: string;
  display: string;
}

export interface SocialMediaLink {
  name: string;
  url: string;
}

export const servicePhones: readonly ServicePhone[] = [];

export function firstServicePhone(): ServicePhone | undefined {
  return servicePhones[0];
}

/** Main office and billing inquiries (distinct from field service lines above). */
export const officeBillingPhone: ServicePhone | null = null;

export const companyName = "" as const;

export const companySiteUrl = "" as const;

export const companyTagline = "" as const;

export const companyDescription = "" as const;

/** Set when the client provides a public email. Empty hides mailto links. */
export const companyEmail = "" as const;

export interface CompanyAddress {
  streetLine1: string;
  city: string;
  state: string;
  postalCode: string;
}

export const companyAddress = {
  streetLine1: "",
  city: "",
  state: "",
  postalCode: "",
} as const satisfies CompanyAddress;

export const companyAddressLines = [
  companyAddress.streetLine1,
  `${companyAddress.city}, ${companyAddress.state} ${companyAddress.postalCode}`,
] as const;

export const companyAddressSingleLine =
  `${companyAddress.streetLine1}, ${companyAddress.city}, ${companyAddress.state} ${companyAddress.postalCode}` as const;

export const companyAddressMapsUrl = "" as const;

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

export const socialMedia: readonly SocialMediaLink[] = [];
