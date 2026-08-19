import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { buildStandalone } from "./build-standalone.mjs";

const here = dirname(fileURLToPath(import.meta.url));

test("committed Romy standalone artifacts match current source", async () => {
  const outDir = mkdtempSync(join(tmpdir(), "romy-standalone-check-"));

  try {
    await buildStandalone(outDir);

    for (const name of [
      "bundle.js",
      "simple-bundle.js",
      "romy-ecosystem.html",
      "romy-ecosystem-technical.html",
    ]) {
      assert.equal(
        readFileSync(join(here, name), "utf8"),
        readFileSync(join(outDir, name), "utf8"),
        `${name} is stale; run npm run build:romy`,
      );
    }
  } finally {
    rmSync(outDir, { recursive: true, force: true });
  }
});

test("public ecosystem view omits the internal technical map", () => {
  const html = readFileSync(join(here, "romy-ecosystem.html"), "utf8");

  assert.match(html, /Romy - Ecosystem/);
  assert.doesNotMatch(html, /romy-ecosystem-technical\.html/);
  assert.match(html, /Behind the scenes/);
});

test("public ecosystem view includes named hover detail and corpus routing", () => {
  const html = readFileSync(join(here, "romy-ecosystem.html"), "utf8");
  const source = readFileSync(join(here, "simple-main.jsx"), "utf8");

  assert.match(html, /graph-node-hit/);
  assert.match(source, /External action block/);
  assert.match(source, /Position · Audience · Channels · Plan/);
});
