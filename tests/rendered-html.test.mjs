import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

test("builds a Vue 3 application shell", async () => {
  const [html, app, packageJson] = await Promise.all([
    readFile(new URL("../dist/index.html", import.meta.url), "utf8"),
    readFile(new URL("../src/App.vue", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(html, /<title>鲜田集 \| 农产品电商平台<\/title>/);
  assert.match(
    html,
    /<script type="module" crossorigin src="\/assets\/.*\.js"><\/script>/,
  );
  assert.match(app, /<script setup lang="ts">/);
  assert.match(app, /v-for="product in products"/);
  assert.match(packageJson, /"vue":/);
  assert.doesNotMatch(packageJson, /"react"|"next"|"vinext"/);
});

test("packages Sites metadata with the static build", async () => {
  const hosting = await readFile(
    new URL("../dist/.openai/hosting.json", import.meta.url),
    "utf8",
  );

  assert.match(hosting, /"project_id"/);
  await assert.rejects(access(new URL("../dist/server/index.js", import.meta.url)));
});
