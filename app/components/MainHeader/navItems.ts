import type { NavItem } from "~/types";
import { siteServices } from "~/constants/services";

export const navItems: NavItem[] = [
  { kind: "link", label: "Home", to: "/" },
  {
    kind: "dropdown",
    id: "services",
    label: "Services",
    to: "/services",
    children: siteServices.map((service) => ({
      label: service.name,
      to: service.path,
    })),
  },
  {
    kind: "dropdown",
    id: "about",
    label: "About",
    to: "/about",
    children: [
      { label: "Service Area", to: "/service-area" },
      { label: "FAQs", to: "/faqs" },
    ],
  },
  { kind: "link", label: "Contact", to: "/contact" },
];
