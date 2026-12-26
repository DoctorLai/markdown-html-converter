// @vitest-environment node
import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { build } from "vite";

const SITE = "https://doctorlai.github.io/markdown-html-converter/";

test("gives every page its own canonical URL and lists it in the sitemap", async () => {
  const { output } = await build({
    logLevel: "silent",
    build: { write: false },
  });
  const pages = output.filter((file) => file.fileName.endsWith(".html"));
  const urls = pages.map((page) =>
    page.fileName.replace(/^(.*)index\.html$/, `${SITE}$1`),
  );
  const canonical = pages.map(
    (page) => page.source.match(/rel="canonical"\s+href="([^"]*)"/)?.[1],
  );
  const sitemap = readFileSync("public/sitemap.xml", "utf8");
  const listed = Array.from(
    sitemap.matchAll(/<loc>(.*?)<\/loc>/g),
    ([, url]) => url,
  );

  expect(urls).toContain(`${SITE}docs/`);
  expect(canonical).toEqual(urls);
  expect(listed.sort()).toEqual(urls.sort());
}, 30_000);
