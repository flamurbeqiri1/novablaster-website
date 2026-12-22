import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

describe("legacy Nova Blaster redirects", () => {
  it("sends public pages to the Nova Shooter site and leaves the support API in place", () => {
    const config = JSON.parse(readFileSync(join(root, "vercel.json"), "utf8"));
    const helper = readFileSync(join(root, "lib/legacy-redirects.ts"), "utf8");
    const destinations = Object.fromEntries(
      config.redirects.map((rule) => [rule.source, rule.destination]),
    );

    assert.equal(destinations["/"], "https://novashooter-website.vercel.app/");
    assert.equal(destinations["/privacy"], "https://novashooter-website.vercel.app/privacy");
    assert.equal(destinations["/support"], "https://novashooter-website.vercel.app/support");
    assert.equal(
      destinations["/((?!api/).*)"],
      "https://novashooter-website.vercel.app/$1",
    );
    assert.equal(
      config.redirects.every((rule) => rule.permanent === true),
      true,
    );
    assert.match(helper, /pathname\.startsWith\("\/api\/"\)/);
    assert.doesNotMatch(JSON.stringify(config), /\/api\/support/);
  });
});
