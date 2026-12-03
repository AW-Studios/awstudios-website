import { defineConfig } from "astro/config";

// awstudios.dev: the AW Studios homepage. App sites are separate Vercel projects,
// reached through the rewrites in vercel.json (/lockra, /securebackup).
export default defineConfig({
  site: "https://awstudios.dev",
});
