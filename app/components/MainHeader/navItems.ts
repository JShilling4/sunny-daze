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
  { kind: "link", label: "About", to: "/about" },
  { kind: "link", label: "Location", to: "/location" },
];
