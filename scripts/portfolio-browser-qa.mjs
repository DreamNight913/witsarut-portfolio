import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";

const require = createRequire(join(process.env.QA_BROWSER_DIR, "package.json"));
const { chromium } = require("playwright");
const base = process.env.QA_BASE_URL || "http://127.0.0.1:3000";
const routes = ["/", "/mevote", "/ban-prong", "/hospital", "/singer-crm", "/others", "/qa-missing-page"];
const redirects = { "/hospital": "/ban-prong", "/singer-crm": "/#work", "/others": "/#work" };
const sizes = [[320, 700], [390, 844], [768, 1024], [1440, 1000]];
await mkdir("qa-screenshots", { recursive: true });
const browser = await chromium.launch({ headless: true });
const failures = [];
try {
  for (const locale of ["th", "en"]) {
    for (const [width, height] of sizes) {
      const context = await browser.newContext({ viewport: { width, height }, locale: locale === "th" ? "th-TH" : "en-US", reducedMotion: "reduce" });
      await context.addInitScript(lang => localStorage.setItem("portfolio-locale", lang), locale);
      for (const route of routes) {
        const page = await context.newPage();
        const errors = [];
        page.on("pageerror", error => errors.push(error.message));
        const label = locale + "-" + width + "-" + (route.slice(1) || "home");
        try {
          const response = await page.goto(base + route, { waitUntil: "networkidle" });
          assert.ok(response);
          assert.equal(response.status(), route === "/qa-missing-page" ? 404 : 200);
          await page.waitForFunction(lang => document.documentElement.lang === lang, locale);
          await page.evaluate(() => document.fonts.ready);
          if (redirects[route]) assert.equal(page.url(), base + redirects[route]);
          await page.locator("h1").waitFor({ state: "visible" });
          assert.equal(await page.locator("h1").count(), 1);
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
            await page.screenshot({ path: "qa-screenshots/" + label + ".png", fullPage: true, animations: "disabled" });
          }
          if (route === "/") {
            const switchButton = page.getByRole("button", { name: locale === "th" ? "Switch to English" : "เปลี่ยนเป็นภาษาไทย" }).filter({ visible: true });
            await switchButton.click();
            await page.waitForFunction(lang => document.documentElement.lang === lang, locale === "th" ? "en" : "th");
            await page.reload({ waitUntil: "networkidle" });
            // init script resets locale per page; verify toggle again before testing navigation.
            await page.waitForFunction(lang => document.documentElement.lang === lang, locale);
            if (width < 768) {
              await page.getByRole("button", { name: locale === "th" ? "เปิดเมนู" : "Open menu" }).click();
              await page.getByRole("dialog").waitFor({ state: "visible" });
              await page.keyboard.press("Escape");
              await page.getByRole("dialog").waitFor({ state: "hidden" });
            }
          }
          console.log("PASS", label);
        } catch (error) {
          failures.push(label + ": " + error.message);
          await page.screenshot({ path: "qa-screenshots/" + label + "-failed.png", fullPage: true }).catch(() => {});
          console.error("FAIL", label, error.message);
        } finally { await page.close(); }
      }
      await context.close();
    }
  }
} finally { await browser.close(); }
assert.deepEqual(failures, [], failures.join("\n"));
