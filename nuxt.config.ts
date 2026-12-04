import type { Nitro, NitroConfig } from "nitropack";
import { iconifyClientBundleIcons } from "./app/constants/iconify-client-bundle";
import { gtmIds } from "./app/constants/analytics";
import { companyName, companySiteUrl } from "./app/constants/company";
import { allowSearchIndexing, robotsDirective } from "./app/constants/seo";

// https://nuxt.com/docs/api/configuration/nuxt-config

const ogImageUrl = `${companySiteUrl}/images/placeholder.webp`;
const ogImageAlt = companyName;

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
    prerender: {
      autoSubfolderIndex: false, // Generates /about.html instead of /about/index.html
      routes: ["/robots.txt"],
    },
  },
  runtimeConfig: {
    resendApiKey: "",
    contactEmail: "",
    contactEmail2: "",
    fromEmail: "",
    public: {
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
      title: companyName,
      htmlAttrs: {
        lang: "en",
      },
      meta: [
        {
          name: "description",
          content: "",
        },
        {
          key: "robots",
          name: "robots",
          content: robotsDirective(process.env.NUXT_PUBLIC_SITE_LIVE),
        },
        {
          property: "og:site_name",
          content: companyName,
        },
        {
          property: "og:url",
          content: companySiteUrl,
        },
        {
          property: "og:type",
          content: "website",
        },
        {
          property: "og:title",
          content: companyName,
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
          content: ogImageUrl,
        },
        {
          name: "twitter:image:alt",
          content: ogImageAlt,
        },
        {
          property: "og:locale",
          content: "en_US",
        },
        {
          property: "og:image",
          content: ogImageUrl,
        },
        { property: "og:image:type", content: "image/webp" },
        { property: "og:image:width", content: "1536" },
        { property: "og:image:height", content: "1024" },
        {
          property: "og:image:alt",
          content: ogImageAlt,
        },
        { name: "theme-color", content: "#141414" },
        { name: "apple-mobile-web-app-title", content: companyName },
      ],
      script: [
        ...gtmIds.map((id) => ({
          key: `gtm-${id}`,
          type: "text/javascript",
          tagPriority: "high" as const,
        })),
      ],
      noscript: gtmIds.map((id) => ({
        key: `gtm-noscript-${id}`,
        tagPosition: "bodyOpen" as const,
      })),
      link: [
        { rel: "icon", href: "/favicon.ico", sizes: "any" },
        { rel: "manifest", href: "/site.webmanifest" },
      ],
    },
  },
  image: {
    quality: 94,
  },
  css: ["~/styles/main.scss"],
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
  compatibilityDate: "2026-06-03",
  devtools: { enabled: true },
  routeRules: {
    "/thank-you": {
      prerender: false,
      headers: {
        "X-Robots-Tag": "noindex, nofollow",
        "Cache-Control": "private, no-store",
      },
    },
    ...(allowSearchIndexing(process.env.NUXT_PUBLIC_SITE_LIVE)
      ? {}
      : {
          "/**": {
            headers: { "X-Robots-Tag": "noindex, nofollow" },
          },
        }),
  },
});
