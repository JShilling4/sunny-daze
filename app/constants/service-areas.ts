export interface ServiceAreaCity {
  name: string;
  slug: string;
  county: string;
  nearbyCities: readonly string[];
  localBlurb?: string;
  localDetail?: string;
}

function normalizeServiceAreaSlug(value: string): string {
  return value.replace(/\./g, "").replace(/\s+/g, "-").toLowerCase();
}

export const serviceAreas: readonly ServiceAreaCity[] = [
  {
    name: "",
    slug: "sample-city",
    county: "",
    nearbyCities: [],
    localBlurb: "",
    localDetail: "",
  },
];

export const serviceAreaRadiusBlurb = "" as const;

export const serviceAreaCityNames = serviceAreas.map((city) => city.name);

export function getServiceAreaCity(
  nameOrSlug: string,
): ServiceAreaCity | undefined {
  const normalized = normalizeServiceAreaSlug(nameOrSlug);
  return serviceAreas.find(
    (city) =>
      city.name === nameOrSlug ||
      normalizeServiceAreaSlug(city.slug) === normalized,
  );
}

export function serviceAreaGeoPath(nameOrSlug: string): string {
  const city = getServiceAreaCity(nameOrSlug);
  const slug = city?.slug ?? normalizeServiceAreaSlug(nameOrSlug);
  return `/service-area/${slug}`;
}

export function serviceAreaColumns(): [
  readonly ServiceAreaCity[],
  readonly ServiceAreaCity[],
] {
  const midpoint = Math.ceil(serviceAreas.length / 2);
  return [serviceAreas.slice(0, midpoint), serviceAreas.slice(midpoint)];
}
