import { isSiteLive } from "~/utils/site-live";

export function useSiteLive() {
  const config = useRuntimeConfig();

  const siteLive = computed(() => isSiteLive(config.public.siteLive));

  return { siteLive };
}
