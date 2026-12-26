import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

// Sites' preview daemon passes Vite-compatible host and strictPort options.
// Keep the local Next.js entrypoint and translate just those option names.
const args = process.argv.slice(2).flatMap((option) => {
  if (option === "--strictPort") return [];
  if (option === "--host") return ["--hostname"];
  if (option.startsWith("--host=")) return [option.replace("--host=", "--hostname=")];
  return [option];
});
const child = spawn(process.execPath, [fileURLToPath(new URL("../node_modules/next/dist/bin/next", import.meta.url)), "dev", ...args], { stdio: "inherit" });
child.on("exit", (code) => process.exit(code ?? 1));
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => child.kill(signal));
