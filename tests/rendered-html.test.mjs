import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("https://shusen-ni.example/", {
      headers: {
        accept: "text/html",
        host: "shusen-ni.example",
        "x-forwarded-host": "shusen-ni.example",
        "x-forwarded-proto": "https",
      },
    }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the complete academic homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Shusen Ni \| Multiphase Motor Drives<\/title>/i);
  assert.match(html, /Building reliable, efficient electric drives/);
  assert.match(html, /Selected publications/);
  assert.match(html, /Research projects/);
  assert.match(html, /Academic service/);
  assert.match(html, /assets\/publications\/J1\.png/);
  assert.match(html, /assets\/projects\/multiphase-propulsion\.png/);
  assert.match(html, /https:\/\/shusen-ni\.example\/og\.png/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|Your site is taking shape/i);
});

test("keeps replacement assets and CV handoff ready", async () => {
  const [page, layout, packageJson, checklist] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../MEDIA_CHECKLIST.md", import.meta.url), "utf8"),
  ]);

  for (const path of [
    "/assets/publications/J1.png",
    "/assets/publications/J2.png",
    "/assets/publications/J3.png",
    "/assets/publications/J4.png",
    "/assets/projects/multiphase-propulsion.png",
    "/assets/projects/inwheel-motor.png",
    "/assets/projects/megawatt-generation.png",
    "/assets/projects/hf-transformer.png",
  ]) {
    assert.match(`${page}\n${checklist}`, new RegExp(path.replaceAll("/", "\\/")));
  }

  assert.match(layout, /openGraph/);
  assert.match(layout, /twitter/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await access(new URL("../public/og.png", import.meta.url));
  await access(new URL("../public/assets/cv/Shusen_Ni_Academic_CV.pdf", import.meta.url));
});
