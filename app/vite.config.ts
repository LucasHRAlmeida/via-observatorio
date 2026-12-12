import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
// @ts-ignore módulo .mjs sem tipos
import { buildFeed, feedModule } from "./scripts/build-feed.mjs";

// Os dados vêm de ../dados (fonte única do repositório); não copiar para app/.
const DADOS = resolve(__dirname, "../dados");
const VIRTUAL = "virtual:via-feed";
const RESOLVED = "\0" + VIRTUAL;

// O filtro de revisão acontece aqui, no build: com VITE_PUBLIC_ONLY=true o bundle
// só leva o que foi revisado (ver scripts/build-feed.mjs).
function viaFeed(publicOnly: boolean): Plugin {
  return {
    name: "via-feed",
    resolveId(id) { return id === VIRTUAL ? RESOLVED : null; },
    load(id) {
      if (id !== RESOLVED) return null;
      const { files, feed } = buildFeed(DADOS, publicOnly);
      for (const f of files) this.addWatchFile(resolve(DADOS, f));
      return feedModule(feed);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const publicOnly = (process.env.VITE_PUBLIC_ONLY ?? env.VITE_PUBLIC_ONLY) === "true";
  return { plugins: [viaFeed(publicOnly), react()], server: { fs: { allow: [".."] } } };
});
