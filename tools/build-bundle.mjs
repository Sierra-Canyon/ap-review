// Bundles the site for GitHub Pages: app.bundle.js (the app) plus one file per course deck in bundle/, loaded only when
// that course is opened (courses.js). Why: GitHub Pages limits requests per IP address, and a school sends every student
// through one address. Loading the modules one by one was about 800 requests and 20 MB per page load.
// Run after any change to app.js, a deck, or anything they import, before testing and before committing:
//   npm run build
// firebase-config.js stays a separate file (the bundle imports it at run time), so each copy of the repo keeps its own.
// Shared chunks carry a content hash in their names; the build empties bundle/ first, so commit with `git add -A bundle`.
import { readdirSync, statSync, rmSync, renameSync } from "node:fs";
let build;
try { ({ build } = await import("esbuild")); } catch (e) {
  console.error("esbuild could not load on this computer. Run `npm install` in this folder first, then `npm run build` again.\n" + e.message);
  process.exit(1);
}
// Build into a scratch folder, and replace app.bundle.js and bundle/ only when the build succeeds.
const TMP = ".bundle-tmp";
rmSync(TMP, { recursive: true, force: true });
try {
  await build({
    entryPoints: { "app.bundle": "app.js" }, bundle: true, splitting: true, format: "esm", minify: true, target: "es2020",
    outdir: TMP, chunkNames: "bundle/[name]-[hash]", external: ["./firebase-config.js"], legalComments: "none", logLevel: "warning",
  });
} catch (e) {
  rmSync(TMP, { recursive: true, force: true });
  console.error("The build failed, so app.bundle.js and bundle/ were left as they were.\n" + e.message.split("\n")[0] + "\nIf the message is about a missing esbuild binary for this platform, run `npm install` and try again.");
  process.exit(1);
}
rmSync("bundle", { recursive: true, force: true });
renameSync(`${TMP}/bundle`, "bundle");
renameSync(`${TMP}/app.bundle.js`, "app.bundle.js");
rmSync(TMP, { recursive: true, force: true });
const files = readdirSync("bundle"), size = (f) => statSync(f).size / 1e6;
console.log(`app.bundle.js ${size("app.bundle.js").toFixed(2)} MB; bundle/: ${files.length} files, largest ${Math.max(...files.map((f) => size("bundle/" + f))).toFixed(2)} MB`);
