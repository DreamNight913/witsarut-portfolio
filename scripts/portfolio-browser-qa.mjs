import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";

const require = createRequire(join(process.env.QA_BROWSER_DIR, "package.json"));
const { chromium } = require("playwright");
const base = process.env.QA_BASE_URL || "http://127.0.0.1:3000";
const routes = ["/", "/work", "/mevote", "/ban-prong", "/singer-crm", "/qa-missing-page"];
const redirects = { "/hospital": "/ban-prong", "/others": "/#work" };
const caseSections = {
  "/mevote": ["mevote-moment", "mevote-backoffice"],
  "/ban-prong": ["activity-flow", "ban-prong-secondary"],
  "/singer-crm": ["singer-member", "singer-admin"],
};
const sizes = [[320, 700], [390, 844], [768, 1024], [1440, 1000]];
const screenshotDir = process.env.QA_SCREENSHOT_DIR || "qa-screenshots";
await mkdir(screenshotDir, { recursive: true });
const executablePath = process.env.QA_BROWSER_EXECUTABLE;
const browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath, args: ["--no-sandbox"] } : {}) });
const failures = [];
try {
  for (const locale of ["th", "en"]) {
    for (const [width, height] of sizes) {
      const context = await browser.newContext({ viewport: { width, height }, locale: locale === "th" ? "th-TH" : "en-US", reducedMotion: "reduce" });
      for (const route of locale === "th" ? [...routes, ...Object.keys(redirects)] : routes) {
        const page = await context.newPage();
        page.setDefaultTimeout(10000);
        const errors = [];
        page.on("pageerror", error => errors.push(error.message));
        const label = locale + "-" + width + "-" + (route.slice(1) || "home");
        try {
          const localized = locale === "en" ? "/en" + (route === "/" ? "" : route) : route;
          const response = await page.goto(base + localized, { waitUntil: "load" });
          assert.ok(response);
          assert.equal(response.status(), route === "/qa-missing-page" ? 404 : 200);
          await page.waitForFunction(lang => document.documentElement.lang === lang, locale);
          await page.evaluate(() => document.fonts.ready);
          if (redirects[route]) assert.equal(page.url(), base + redirects[route]);
          await page.locator("h1").waitFor({ state: "visible" });
          assert.equal(await page.locator("h1").count(), 1);
          if (caseSections[route]) {
            const sectionIds = caseSections[route];
            const counts = await page.evaluate(ids => ids.map(id =>
              document.getElementById(id)?.closest("section")?.querySelectorAll("figure:has(figcaption)").length ?? 0,
            ), sectionIds);
            assert.ok(counts[0] >= 8 && counts[1] >= 4, route + " needs at least 8 + 4 illustrated case cards");
          }
          const images = page.locator("main img");
          for (const img of await images.all()) {
            await img.scrollIntoViewIfNeeded();
            await img.evaluate(el => el.decode());
            assert.ok(await img.evaluate(el => el.naturalWidth > 0), "Image failed to decode");
          }
          await page.evaluate(() => window.scrollTo(0, 0));
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), "Horizontal overflow");
          assert.deepEqual(errors, []);
          if (route === "/" || route === "/mevote" || route === "/ban-prong" || route === "/qa-missing-page") {
            await page.screenshot({ path: join(screenshotDir, label) + ".png", fullPage: true, animations: "disabled" });
          }
          if (route === "/") {
            const switchButton = page.getByRole("link", { name: locale === "th" ? "Switch to English" : "เปลี่ยนเป็นภาษาไทย" }).filter({ visible: true });
            await switchButton.click();
            await page.waitForFunction(lang => document.documentElement.lang === lang, locale === "th" ? "en" : "th");
            const otherHome = locale === "th" ? "/en" : "/";
            await page.waitForURL(base + otherHome);
            await page.reload({ waitUntil: "load" });
            await page.waitForFunction(lang => document.documentElement.lang !== lang, locale);
            if (width < 768) {
              await page.getByRole("button", { name: locale === "th" ? "Open menu" : "เปิดเมนู" }).click();
              await page.getByRole("dialog").waitFor({ state: "visible" });
              await page.keyboard.press("Escape");
              await page.getByRole("dialog").waitFor({ state: "hidden" });
            }
          }
          console.log("PASS", label);
        } catch (error) {
          failures.push(label + ": " + error.message);
          await page.screenshot({ path: join(screenshotDir, label) + "-failed.png", fullPage: true }).catch(() => {});
          console.error("FAIL", label, error.message);
        } finally { await page.close(); }
      }
      await context.close();
    }
  }
} finally { await browser.close(); }
assert.deepEqual(failures, [], failures.join("\n"));
