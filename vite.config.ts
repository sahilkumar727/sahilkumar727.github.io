// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const githubRepositoryParts = process.env["GITHUB_REPOSITORY"]?.split("/");
const githubOwner = githubRepositoryParts?.[0];
const githubRepository = githubRepositoryParts?.[1];
const isUserOrOrganizationSite =
  typeof githubOwner === "string" &&
  typeof githubRepository === "string" &&
  githubRepository.toLowerCase() === `${githubOwner.toLowerCase()}.github.io`;
const base =
  process.env["GITHUB_ACTIONS"] === "true" && githubRepository && !isUserOrOrganizationSite
    ? `/${githubRepository}/`
    : "/";

export default defineConfig({
  // Use Nitro’s Vercel preset for the production deployment.
  nitro: { preset: "vercel" },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    pages: [{ path: "/" }, { path: "/projects" }],
    prerender: {
      enabled: true,
      autoStaticPathsDiscovery: false,
      crawlLinks: false,
    },
  },
  vite: { base },
});
