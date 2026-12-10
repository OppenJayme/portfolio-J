import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const files = readdirSync("out", { recursive: true });
let checked = 0;

for (const file of files.filter((file) => file.endsWith(".html"))) {
  const html = readFileSync(join("out", file), "utf8");
  for (const match of html.matchAll(
    /<(?:a|link|img|script|iframe)\b[^>]*\b(?:href|src)="([^"]+)"/g,
  )) {
    const url = match[1].split(/[?#]/)[0];
    if (!url.startsWith("/")) continue;
    assert(
      url === basePath || url.startsWith(`${basePath}/`),
      `${file}: missing deployment prefix in ${url}`,
    );
    const local = join("out", decodeURIComponent(url.slice(basePath.length)));
    assert(existsSync(local), `${file}: missing target ${url}`);
    if (statSync(local).isDirectory())
      assert(
        existsSync(join(local, "index.html")),
        `${file}: missing page ${url}`,
      );
    checked++;
  }
}

assert(checked > 0, "No exported links or assets were checked");
console.log(`Verified ${checked} local links and assets in the static export.`);
