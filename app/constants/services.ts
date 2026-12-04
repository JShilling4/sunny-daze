import type { AppIconName } from "~/constants/icons";

export interface SiteService {
  name: string;
  slug: string;
  path: string;
  icon: AppIconName;
  summary: string;
  symptom: string;
  detail: string;
}

export const siteServices: readonly SiteService[] = [
  {
    name: "",
    slug: "sample-service",
    path: "/services/sample-service",
    icon: "house",
    summary: "",
    symptom: "",
    detail: "",
  },
] as const;

type ServiceSlug = (typeof siteServices)[number]["slug"];

export const homeServiceGroups: readonly {
  id: string;
  label: string;
  slugs: readonly ServiceSlug[];
}[] = [
  {
    id: "sample",
    label: "",
    slugs: ["sample-service"],
  },
];

export function getSiteService(slug: string): SiteService | undefined {
  return siteServices.find((service) => service.slug === slug);
}

export function homeServicesByGroup(): {
  id: string;
  label: string;
  services: SiteService[];
}[] {
  return homeServiceGroups.map((group) => ({
    id: group.id,
    label: group.label,
    services: group.slugs.map((slug) => {
      const service = getSiteService(slug);
      if (!service) {
        throw new Error(`Unknown service slug: ${slug}`);
      }
      return service;
    }),
  }));
}
