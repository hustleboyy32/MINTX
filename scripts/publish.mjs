#!/usr/bin/env node
/**
 * Publica cambios locales → GitHub → Vercel redeploy (rama main).
 * Uso: npm run publish -- "mensaje del commit"
 */
import { execSync } from "node:child_process";

const message =
  process.argv.slice(2).join(" ").trim() || "sync: actualización MINTX";

function run(cmd) {
  return execSync(cmd, { stdio: "inherit", encoding: "utf8" });
}

try {
  const status = execSync("git status --porcelain", { encoding: "utf8" }).trim();
  if (!status) {
    console.log("Nada que publicar (working tree limpio).");
    process.exit(0);
  }

  console.log("Publicando a GitHub (main)…");
  run("git add -A");
  run(`git commit -m ${JSON.stringify(message)}`);
  run("git push origin main");
  console.log(
    "\nPush listo. Vercel suele redeployear en 1–3 min en mintx-lime.vercel.app",
  );
} catch (err) {
  console.error(err?.message ?? err);
  process.exit(1);
}