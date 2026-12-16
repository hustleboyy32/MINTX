#!/usr/bin/env node
/**
 * Tras guardar archivos, espera unos segundos y hace npm run publish.
 * Dejalo corriendo en una terminal mientras editás.
 */
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const WATCH_DIRS = ["src", "data", "public", "design"];
const DEBOUNCE_MS = 25_000;

let timer = null;
let publishing = false;

function debouncedPublish() {
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    if (publishing) return;
    publishing = true;
    console.log(`\n[watch-sync] Cambios detectados → publicando…`);
    const child = spawn("npm", ["run", "publish", "--", "sync: auto desde watch"], {
      cwd: ROOT,
      stdio: "inherit",
      shell: true,
    });
    child.on("exit", (code) => {
      publishing = false;
      if (code === 0) console.log("[watch-sync] En vivo en ~1–3 min (Vercel).");
      else console.log("[watch-sync] Publish falló — revisá git/ red.");
    });
  }, DEBOUNCE_MS);
}

function watchDir(rel) {
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) return;
  fs.watch(abs, { recursive: true }, (_evt, file) => {
    if (!file) return;
    if (file.includes("node_modules") || file.includes(".next")) return;
    console.log(`[watch-sync] ${rel}/${file}`);
    debouncedPublish();
  });
  console.log(`[watch-sync] Observando ${rel}/`);
}

console.log(
  "MINTX watch-sync — cada guardado publica a GitHub tras ~25s sin más cambios.",
);
console.log("Ctrl+C para detener.\n");

for (const dir of WATCH_DIRS) watchDir(dir);