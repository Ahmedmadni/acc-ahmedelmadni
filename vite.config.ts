// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import type { Plugin } from "vite";

/** Opt-in client build diagnostics only. Never emit these reports into public assets. */
function cmaClientBundleProfile(): Plugin {
  return {
    name: "cma-client-bundle-profile",
    apply: "build",
    generateBundle(_options, bundle) {
      if (this.environment.name !== "client") return;
      const chunks = Object.values(bundle).flatMap(entry => {
        if (entry.type !== "chunk") return [];
        return [{
          fileName: entry.fileName,
          isEntry: entry.isEntry,
          bytes: Buffer.byteLength(entry.code),
          imports: entry.imports,
          dynamicImports: entry.dynamicImports,
          modules: Object.entries(entry.modules).map(([id, module]) => ({
            id: id.replaceAll("\\", "/").replace(process.cwd().replaceAll("\\", "/") + "/", ""),
            renderedBytes: module.renderedLength,
            originalBytes: module.originalLength,
          })).sort((a,b) => b.renderedBytes - a.renderedBytes),
        }];
      }).sort((a,b) => b.bytes - a.bytes);
      const reportDir = resolve(process.cwd(), "artifacts/cma-production-transfer");
      mkdirSync(reportDir, { recursive: true });
      writeFileSync(resolve(reportDir, "client-bundle-profile.json"), JSON.stringify({ chunks }, null, 2));
    },
  };
}

// Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
// @cloudflare/vite-plugin builds from this — wrangler.jsonc main alone is insufficient.
export default defineConfig({
  vite: { plugins: process.env.CMA_BUNDLE_PROFILE === "1" ? [cmaClientBundleProfile()] : [] },
  tanstackStart: {
    server: { entry: "server" },
  },
});
