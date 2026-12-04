/**
 * Agency and client Google Tag Manager containers.
 * Blank IDs are skipped and not loaded.
 */
export const agencyGtmId = "";

/** Client Google Tag Manager container. Leave blank to skip. */
export const clientGtmId = "";

const gtmIdPattern = /^GTM-[A-Z0-9]+$/;

export const gtmIds = [agencyGtmId, clientGtmId].filter((id) =>
  gtmIdPattern.test(id),
);
