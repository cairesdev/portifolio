import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// As páginas são geradas no build e não se atualizam sozinhas: dispensa bucket R2.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
