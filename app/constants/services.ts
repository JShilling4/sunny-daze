export interface SiteService {
  name: string;
  slug: string;
  path: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export const siteServices: readonly SiteService[] = [
  {
    name: "Tanning beds",
    slug: "tanning",
    path: "/services/tanning",
    summary:
      "Sunny Daze has several levels of lay-down and stand-up beds. A tanning specialist can walk you through the equipment and help you start a plan.",
    image: "/images/service-tanning.jpg",
    imageAlt: "Turquoise ocean under a bright sky with white clouds",
  },
  {
    name: "Sunless tanning",
    slug: "sunless-tanning",
    path: "/services/sunless-tanning",
    summary:
      "The VersaSpa spray tan takes a few minutes and skips the UV. You can go light or deeper, including a clear solution that will not stain your clothes.",
    image: "/images/service-sunless.jpg",
    imageAlt: "Blue sky with scattered white clouds",
  },
  {
    name: "Red light therapy",
    slug: "red-light-therapy",
    path: "/services/red-light-therapy",
    summary:
      "Red light sessions use red and near-infrared light, with no UV. It sits alongside the tanning menu for people who want time on their skin without a bed.",
    image: "/images/service-red-light.jpg",
    imageAlt: "Clear turquoise water along a rocky shore under a pale sky",
  },
];

export function getSiteService(slug: string): SiteService | undefined {
  return siteServices.find((service) => service.slug === slug);
}
