import {
  companySiteUrl,
  companyName,
  companyEmail,
  companyAddress,
  companyDescription,
  servicePhones,
  socialMedia,
  thumbtackProfileUrl,
  yelpProfileUrl,
  googleReviewUrl,
} from "~/constants/company";
import { serviceAreas } from "~/constants/service-areas";
import { siteServices } from "~/constants/services";

export const businessId = `${companySiteUrl}/#business`;

function areaServedPlaces() {
  return serviceAreas.map((city) => ({
    "@type": "City" as const,
    name: city.name,
    containedInPlace: {
      "@type": "State" as const,
      name: companyAddress.state,
    },
  }));
}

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
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": businessId,
    name: companyName,
    description: companyDescription,
    url: companySiteUrl,
    image: `${companySiteUrl}/images/placeholder.webp`,
    logo: {
      "@type": "ImageObject",
      url: `${companySiteUrl}/images/placeholder.webp`,
    },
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
    areaServed: areaServedPlaces(),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "",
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
      ...socialMedia.map((s) => s.url),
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
    description,
    url: absoluteUrl(path),
    provider: { "@id": businessId },
    areaServed: areaServedPlaces(),
  };
}

export function buildServiceAreaPageSchema(params: {
  cityName: string;
  county: string;
  pagePath: string;
  pageTitle: string;
  description: string;
}) {
  const pageUrl = absoluteUrl(params.pagePath);
  const countyName = params.county.trim()
    ? `${params.county.trim()} County`
    : "";
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: params.pageTitle,
    description: params.description,
    about: { "@id": businessId },
    contentLocation: {
      "@type": "City",
      name: params.cityName,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: countyName,
        containedInPlace: {
          "@type": "State",
          name: companyAddress.state,
        },
      },
    },
  };
}

export function jsonLdScript(schema: Record<string, unknown>): string {
  return JSON.stringify(schema);
}
