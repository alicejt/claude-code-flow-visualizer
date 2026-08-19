import { build } from "esbuild";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = dirname(here);

export async function buildStandalone(outDir = here) {
  const scratch = mkdtempSync(join(tmpdir(), "romy-standalone-"));
  const scratchTechnicalBundle = join(scratch, "bundle.js");
  const scratchSimpleBundle = join(scratch, "simple-bundle.js");

  try {
    await build({
      bundle: true,
      define: { "process.env.NODE_ENV": '"production"' },
      entryPoints: [join(root, "main.jsx")],
      format: "iife",
      legalComments: "eof",
      minify: true,
      outfile: scratchTechnicalBundle,
      platform: "browser",
    });

    await build({
      bundle: true,
      define: { "process.env.NODE_ENV": '"production"' },
      entryPoints: [join(here, "simple-main.jsx")],
      format: "iife",
      legalComments: "eof",
      loader: { ".css": "text", ".svg": "dataurl" },
      minify: true,
      outfile: scratchSimpleBundle,
      platform: "browser",
    });

    const technicalBundle = readFileSync(scratchTechnicalBundle, "utf8");
    const simpleBundle = readFileSync(scratchSimpleBundle, "utf8");
    if (technicalBundle.includes("</script>") || simpleBundle.includes("</script>")) {
      throw new Error("Standalone bundle contains a closing script tag");
    }

    const technicalHtml = [
      "<!doctype html>",
      '<html lang="en">',
      "<head>",
      '<meta charset="UTF-8"/>',
      '<meta name="viewport" content="width=device-width, initial-scale=1.0"/>',
      "<title>Romy - Technical Ecosystem Map</title>",
      '<script src="https://cdn.tailwindcss.com"></script>',
      "<script>window.__ROMY_AUTOLOAD=true;</script>",
      "</head>",
      "<body>",
      '<div id="root"></div>',
      `<script>${technicalBundle}</script>`,
      "</body>",
      "</html>",
      "",
    ].join("\n");

    const simpleHtml = [
      "<!doctype html>",
      '<html lang="en">',
      "<head>",
      '<meta charset="UTF-8"/>',
      '<meta name="viewport" content="width=device-width, initial-scale=1.0"/>',
      '<meta name="description" content="A simplified view of the Romy ecosystem: what it knows, what it does, where approval sits and what it learns."/>',
      '<meta name="color-scheme" content="light"/>',
      "<title>Romy - Ecosystem</title>",
      "</head>",
      "<body>",
      '<div id="root"></div>',
      `<script>${simpleBundle}</script>`,
      "</body>",
      "</html>",
      "",
    ].join("\n");

    const frameCss = [
      "html, body, #root { min-height: 100%; }",
      "body.romy-frame-only { background: #ffffff !important; }",
      "body.romy-frame-only .site-header,",
      "body.romy-frame-only .hero,",
      "body.romy-frame-only .inventory-strip,",
      "body.romy-frame-only .architecture-heading,",
      "body.romy-frame-only .system-section,",
      "body.romy-frame-only .areas-section,",
      "body.romy-frame-only footer { display: none !important; }",
      "body.romy-frame-only .page { min-height: 100vh; background: #ffffff !important; }",
      "body.romy-frame-only main { width: 100% !important; margin: 0 !important; }",
      "body.romy-frame-only .architecture-section { display: block !important; padding: 0 !important; }",
      "body.romy-frame-only .architecture-shell { margin: 0 !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; }",
      "body.romy-frame-only .architecture-canvas { background: #ffffff !important; }",
      "body.romy-frame-only .ecosystem-graph { height: clamp(500px, calc(100vh - 190px), 700px) !important; min-height: 0 !important; }",
      "@media (max-width: 620px) { body.romy-frame-only .ecosystem-graph { height: calc(100vh - 240px) !important; min-height: 440px !important; } }",
    ].join("\n");

    const frameHtml = [
      "<!doctype html>",
      '<html lang="en">',
      "<head>",
      '<meta charset="UTF-8"/>',
      '<meta name="viewport" content="width=device-width, initial-scale=1.0"/>',
      '<meta name="description" content="Interactive frame-only view of the Romy ecosystem architecture."/>',
      '<meta name="color-scheme" content="light"/>',
      "<title>Romy - Ecosystem Frame</title>",
      `<style id="romy-frame-only-styles">${frameCss}</style>`,
      "</head>",
      '<body class="romy-frame-only">',
      '<div id="root"></div>',
      `<script>${simpleBundle}</script>`,
      "</body>",
      "</html>",
      "",
    ].join("\n");

    writeFileSync(join(outDir, "bundle.js"), technicalBundle);
    writeFileSync(join(outDir, "simple-bundle.js"), simpleBundle);
    writeFileSync(join(outDir, "romy-ecosystem-technical.html"), technicalHtml);
    writeFileSync(join(outDir, "romy-ecosystem.html"), simpleHtml);
    writeFileSync(join(outDir, "romy-ecosystem-frame.html"), frameHtml);
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await buildStandalone();
  console.log("wrote simplified, frame-only and technical Romy ecosystem views");
}
