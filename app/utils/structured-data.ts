import {
  companyAddress,
  companyDescription,
  companyEmail,
  companyName,
  companyOpeningHours,
  companySiteUrl,
  googleReviewUrl,
  servicePhones,
  socialMedia,
  thumbtackProfileUrl,
  yelpProfileUrl,
} from "~/constants/company";
import { siteServices } from "~/constants/services";

export const businessId = `${companySiteUrl}/#business`;

const portage = {
  "@type": "City" as const,
  name: "Portage",
  containedInPlace: {
    "@type": "State" as const,
    name: companyAddress.state,
  },
};

export function absoluteUrl(path: string): string {
  return `${companySiteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.to ? { item: absoluteUrl(item.to) } : {}),
    })),
  };
}

export function buildBusinessSchema() {
  const primaryPhone = servicePhones[0];
  const logoUrl = `${companySiteUrl}/images/sunny-daze-logo-new.png`;
  return {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": businessId,
    name: companyName,
    description: companyDescription,
    url: companySiteUrl,
    image: logoUrl,
    logo: { "@type": "ImageObject", url: logoUrl },
    telephone: primaryPhone?.tel.replace("tel:", "") ?? "",
    ...(companyEmail ? { email: companyEmail } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: companyAddress.streetLine1,
      addressLocality: companyAddress.city,
      addressRegion: companyAddress.state,
      postalCode: companyAddress.postalCode,
      addressCountry: "US",
    },
    areaServed: portage,
    openingHoursSpecification: companyOpeningHours.map((row) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: row.dayOfWeek.map((day) => `https://schema.org/${day}`),
      opens: row.opens,
      closes: row.closes,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: siteServices.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          url: absoluteUrl(service.path),
        },
      })),
    },
    sameAs: [
      ...socialMedia.map((entry) => entry.url),
      thumbtackProfileUrl,
      yelpProfileUrl,
      googleReviewUrl,
    ].filter((url) => url !== ""),
  };
}

export function buildServiceSchema(path: string, description: string) {
  const service = siteServices.find((entry) => entry.path === path);
  if (!service) {
    throw new Error(`No service schema for ${path}`);
  }

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: description || service.summary,
    url: absoluteUrl(path),
    provider: { "@id": businessId },
    areaServed: portage,
  };
}

export function jsonLdScript(schema: Record<string, unknown>): string {
  return JSON.stringify(schema);
}
