import type { siteServices } from "~/constants/services";

type ServicePath = (typeof siteServices)[number]["path"];

export const serviceIllustrationByPath: Record<ServicePath, string> = {
  "/services/sample-service": "/images/placeholder.webp",
};

export function getServiceIllustration(path: string): string | undefined {
  if (Object.prototype.hasOwnProperty.call(serviceIllustrationByPath, path)) {
    return serviceIllustrationByPath[path as ServicePath];
  }
  return undefined;
}
