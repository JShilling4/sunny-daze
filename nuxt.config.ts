import type { Nitro, NitroConfig } from "nitropack";
import { iconifyClientBundleIcons } from "./app/constants/iconify-client-bundle";

// https://nuxt.com/docs/api/configuration/nuxt-config

function stripUseAppConfigFromNitroImportPresets(nitroConfig: NitroConfig) {
  const imports = nitroConfig.imports;
  if (!imports || !("presets" in imports)) {
    return;
  }
  const presets = imports.presets;
  if (!Array.isArray(presets) || !presets.length) {
    return;
  }
  imports.presets = presets.map((preset) => {
    if (typeof preset === "string" || !preset || typeof preset !== "object") {
      return preset;
    }
    if (!("imports" in preset) || !Array.isArray(preset.imports)) {
      return preset;
    }
    return {
      ...preset,
      imports: preset.imports.filter((entry) => {
        if (typeof entry === "string") {
          return entry !== "useAppConfig";
        }
        if (entry && typeof entry === "object" && "name" in entry) {
          return (entry as { name?: string }).name !== "useAppConfig";
        }
        return true;
      }),
    };
  });
}

export default defineNuxtConfig({
  // https://github.com/nuxt/nuxt/issues/34812 — nitropack adds `useAppConfig` to import presets
  // inside `createNitro` *after* `nitro:config`, so a Nitro module (runs before `createUnimport`)
  // strips the preset entry and keeps `@nuxt/nitro-server`'s `imports.imports` override.
  nitro: {
    modules: [
      function dedupeNitroUseAppConfigPreset(nitro: Nitro) {
        stripUseAppConfigFromNitroImportPresets(nitro.options);
      },
    ],
  },
  runtimeConfig: {
    resendApiKey: "",
    contactEmail: "",
    contactEmail2: "",
    fromEmail: "",
    public: {
      /** Flip to true via NUXT_PUBLIC_SITE_LIVE when the site is ready for indexing. */
      siteLive: process.env.NUXT_PUBLIC_SITE_LIVE === "true",
    },
  },
  modules: ["@nuxt/image", "@nuxt/icon", "@nuxt/eslint"],
  // Iconify / Nuxt Icon: see README "Icons" and `app/constants/iconify-client-bundle.ts`.
  icon: {
    // Registered globally as `NuxtIcon` so it does not clash with a generic `Icon` name.
    componentName: "NuxtIcon",
    clientBundle: {
      icons: [...iconifyClientBundleIcons],
      scan: true,
    },
    // When you use Iconify icons, install `@iconify-json/<collection>` and add the
    // collection id here (e.g. `ph` for Phosphor). Empty until you add `iconify` sources.
    serverBundle: {
      collections: [],
    },
  },
  app: {
    head: {
      title: "",
      htmlAttrs: {
        lang: "en",
      },
      meta: [
        {
          name: "description",
          content: "",
        },
        { name: "robots", content: "noindex, nofollow" },
        {
          property: "og:site_name",
          content: "",
        },
        {
          property: "og:type",
          content: "website",
        },
        {
          property: "og:title",
          content: "",
        },
        {
          property: "og:description",
          content: "",
        },
        {
          name: "twitter:card",
          content: "summary_large_image",
        },
        {
          name: "twitter:image",
          content: "https://[].com/images/og-image.png",
        },
        {
          name: "twitter:image:alt",
          content: "",
        },
        {
          property: "og:locale",
          content: "en_US",
        },
        {
          property: "og:image",
          content: "https://[].com/images/og-image.png",
        },
        { property: "og:image:type", content: "image/png" },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "596" },
        {
          property: "og:image:alt",
          content: "",
        },
      ],
      link: [
        // Per-page canonicals are set in each page's useHead.
        // A global canonical pointing to the homepage would cause every inner
        // page to be canonicalized to "/" — a significant SEO error.
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        {
          rel: "icon",
          type: "image/png",
          sizes: "96x96",
          href: "/favicon-96x96.png",
        },
        { rel: "icon", href: "/favicon.ico", sizes: "any" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
        { rel: "manifest", href: "/site.webmanifest" },
      ],
    },
  },
  image: {
    quality: 94,
  },
  css: ["/styles/main.scss"],
  vite: {
    optimizeDeps: {
      include: [
        "@fortawesome/fontawesome-svg-core",
        "@fortawesome/vue-fontawesome",
        "@fortawesome/free-brands-svg-icons",
        "@fortawesome/free-solid-svg-icons",
      ],
    },
  },
  compatibilityDate: "",
  devtools: { enabled: true },
  routeRules: {},
});
