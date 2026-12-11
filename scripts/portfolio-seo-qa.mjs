import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { join } from "node:path";
const require = createRequire(join(process.env.QA_BROWSER_DIR, "package.json"));
const { chromium } = require("playwright");
const origin = "https://witsarut-portfolio.vercel.app";
const base = process.env.QA_BASE_URL ?? "http://127.0.0.1:3000";
const preview = process.argv.includes("--preview");
const routes = [
  ["/", "/en", "เปลี่ยนโจทย์ที่ซับซ้อน", "Turning complex requirements"],
  ["/work", "/en/work", "ผลงานทั้งหมด", "All projects"],
  ["/mevote", "/en/mevote", "MeVote", "MeVote"],
  ["/ban-prong", "/en/ban-prong", "บ้านโปร่ง", "Baan Prong"],
];

const executablePath = process.env.QA_BROWSER_EXECUTABLE;
const browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath, args: ["--no-sandbox"] } : {}) });
try {
  const sitemapResponse = await fetch(base + "/sitemap.xml");
  assert.equal(sitemapResponse.status, 200);
  const map = await sitemapResponse.text();
  const listed = [...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (!preview) {
    for (const url of listed) {
      const path = new URL(url).pathname;
      if (!path.startsWith("/en/") && !routes.some((route) => route[0] === path || route[1] === path)) {
        routes.push([path, "/en" + path]);
      }
    }
  } else assert.equal(listed.length, 0);
  const context = await browser.newContext({javaScriptEnabled:false,locale:"en-US"});
  const page = await context.newPage();
  const titles = new Set(), descriptions = new Set(), images = new Set();
  for (const [th,en,thHeading,enHeading] of routes) {
    for (const [path,locale,heading,alt] of [[th,"th",thHeading,en],[en,"en",enHeading,th]]) {
      const res=await page.goto(base+path);
      assert.equal(res.status(),200,path);
      assert.equal(await page.locator("html").getAttribute("lang"),locale,path);
      const h1 = (await page.locator("h1").textContent()).trim();
      assert.ok(h1 && (!heading || h1.toLowerCase().includes(heading.toLowerCase())), path);
      if (!["/", "/en", "/work", "/en/work"].includes(path)) {
        const summary = page.locator("[data-case-summary]");
        assert.equal(await summary.count(), 1, path + " summary in initial HTML");
        assert.equal(await summary.locator("h2").textContent(), locale === "th" ? "สรุปกรณีศึกษา" : "Case study at a glance");
        assert.deepEqual(await summary.locator("dt").allTextContents(),
          locale === "th" ? ["โจทย์", "สิ่งที่ผมทำ", "ผลที่ยืนยันได้"] : ["The problem", "What I did", "Verified outcome"]);
        const answers = await summary.locator("dd").allTextContents();
        assert.equal(answers.length, 3);
        assert.ok(answers.every((answer) => answer.trim()));
      }
      if (["/mevote", "/en/mevote", "/ban-prong", "/en/ban-prong"].includes(path)) {
        const focus = await page.locator("h1 .studio-project-focus").textContent();
        assert.ok(focus && (await page.title()).includes(focus), path + " visible search focus matches title");
      }
      if (path === "/" || path === "/en") {
        assert.doesNotMatch(await page.title(), /UX\/UI Designer|Business Analyst/i);
      }
      if (path === "/work" || path === "/en/work") {
        const prefix = locale === "en" ? "/en" : "";
        const proof = page.locator("[data-work-capabilities] li a");
        assert.deepEqual(await proof.evaluateAll(links => links.map(link => link.getAttribute("href"))), [
          prefix + "/mevote#voting-design-decision",
          prefix + "/ban-prong#activity-flow",
          prefix + "/mevote#mevote-moment",
        ]);
      }
      const families = await page.evaluate(async () => {
        await document.fonts.ready;
        const family = (el) => getComputedStyle(el).fontFamily.split(",")[0].replace(/[\"']/g, "").trim();
        return {
          text: [...new Set([...document.querySelectorAll("header a, main h1, main h2, main p, main dt, main dd, footer, button")].filter(el => el.getClientRects().length && el.textContent.trim()).map(family))],
          loaded: [...new Set([...document.fonts].filter(f => f.status === "loaded").map(f => f.family.replace(/[\"']/g, "")))],
        };
      });
      assert.deepEqual(families.text, ["Noto Sans Thai"], path);
      assert.ok(families.loaded.length && families.loaded.every(name => name === "Noto Sans Thai"), path);
      const title=await page.title();
      assert.match(title,locale==="th"?/วิศรุต ปะวันนา/:/Witsarut Pawanna/);
      assert.doesNotMatch(title,/UX\/UI Designer/i);
      assert.ok(!titles.has(title),title);titles.add(title);
      const d=await page.locator('head meta[name="description"]').getAttribute("content");
      assert.ok(d.trim()&&!descriptions.has(d),d);descriptions.add(d);
      for (const [selector,value] of [
        ['head link[rel="canonical"]',origin+path],
        ['head link[rel="alternate"][hreflang="th"]',origin+th],
        ['head link[rel="alternate"][hreflang="en"]',origin+en],
        ['head link[rel="alternate"][hreflang="x-default"]',origin+th],
      ]) assert.equal(await page.locator(selector).getAttribute("href"),value,path+" "+selector);
      assert.equal(await page.locator('head meta[property="og:url"]').getAttribute("content"),origin+path);
      images.add(await page.locator('head meta[property="og:image"]').getAttribute("content"));
      assert.equal(await page.locator('head meta[name="twitter:card"]').getAttribute("content"),"summary_large_image");
      const robots=await page.locator('head meta[name="robots"]').getAttribute("content");
      assert.equal(robots,preview?"noindex, nofollow":"index, follow");
      if (!preview && path === (locale === "th" ? "/work" : "/en/work")) {
        const listedProjects = routes.slice(2).map((pair) => pair[locale === "th" ? 0 : 1]).sort();
        const cardProjects = await page.locator("[data-project-card] .portfolio-media-link").evaluateAll(
          (links) => links.map((link) => link.getAttribute("href")).sort(),
        );
        assert.deepEqual(cardProjects, listedProjects, path + " project index vs sitemap");
      }
      const switchLink=page.locator('header a[hreflang="'+(locale==="th"?"en":"th")+'"]').first();
      assert.equal(await switchLink.getAttribute("href"),alt,path);
      if (!preview || !["/", "/en"].includes(path)) assert.equal(await page.locator("[data-preview-slot]").count(), 0);
      console.log("PASS no-JS",path,locale,title);
    }
  }
  for (const url of images) {
    const res=await fetch(base+new URL(url).pathname);
    assert.equal(res.status,200);
    assert.match(res.headers.get('content-type'),/^image\/jpeg/);
    assert.ok((await res.arrayBuffer()).byteLength<180000);
  }
  for (const url of ["/missing-seo-check","/en/missing-seo-check"]) {
    assert.equal((await page.goto(base+url)).status(),404,url);
    assert.match(await page.locator('meta[name="robots"]').first().getAttribute("content"),/noindex/);
  }
  for (const [alias,target] of [["/hospital","/ban-prong"],["/others","/#work"],["/singer-crm","/#work"]]) {
    const res=await fetch(base+alias,{redirect:"manual"});
    assert.equal(res.status,307,alias);
    assert.equal(res.headers.get("location"),target,alias);
  }
  const [robots,sitemap]=await Promise.all(["/robots.txt","/sitemap.xml"].map(async p=>{
    const r=await fetch(base+p);
    assert.equal(r.status,200,p);
    return r.text();
  }));
  assert.match(robots,preview?/Disallow: \//:/Allow: \//);
  if (!preview) {
    const searchGroup = robots.split(/\r?\n\r?\n/).find(group => /User-agent: OAI-SearchBot/i.test(group));
    assert.match(searchGroup ?? "", /User-agent: Googlebot/i);
    assert.match(searchGroup ?? "", /^Allow: \/$/m);
  } else {
    assert.doesNotMatch(robots, /User-agent: (Googlebot|OAI-SearchBot)/i);
  }
  if(!preview){
    assert.ok(robots.includes("Sitemap: "+origin+"/sitemap.xml"));
    assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]).sort(),routes.flatMap(r=>r.slice(0,2).map(p=>origin+p)).sort());
    assert.equal([...sitemap.matchAll(/hreflang="x-default"/g)].length,routes.length * 2);
  } else assert.doesNotMatch(sitemap,/<loc>/);
  if(!preview) {
    for (const [prefix, width] of [["", 390], ["/en", 1440]]) {
      const work = await browser.newPage({viewport:{width,height:900}, reducedMotion:"reduce"});
      const links = work.locator("[data-work-capabilities] li a");
      for (const [index, anchor] of ["voting-design-decision", "activity-flow", "mevote-moment"].entries()) {
        await work.goto(base + prefix + "/work");
        assert.ok(await work.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
        if (index === 0 && process.env.QA_SCREENSHOT_DIR) {
          await work.locator("[data-work-capabilities]").screenshot({path: process.env.QA_SCREENSHOT_DIR + "/Work-help-" + width + ".png", animations:"disabled"});
        }
        await links.nth(index).click();
        await work.waitForURL(url => url.hash === "#" + anchor);
        assert.ok(await work.locator("#" + anchor).isVisible());
        assert.ok(await work.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      }
      await work.close();
      console.log("PASS three proof links and anchors",width,prefix || "th");
    }
    for(const width of [390,1440]){
      const live=await browser.newPage({viewport:{width,height:950},reducedMotion:"reduce"});
      const errors=[];live.on("pageerror",e=>errors.push(e.message));
      await live.goto(base+"/mevote",{waitUntil:"load"});
      const summary = live.locator("[data-case-summary]");
      await summary.scrollIntoViewIfNeeded();
      assert.ok(await summary.evaluate((el) => el.scrollWidth <= el.clientWidth + 1));
      if (process.env.QA_SCREENSHOT_DIR) {
        await summary.screenshot({path: process.env.QA_SCREENSHOT_DIR + "/Case-summary-" + width + ".png", animations:"disabled"});
      }
      await live.locator('header a[hreflang="en"]:visible').click();
      await live.waitForURL(base+"/en/mevote");
      assert.equal(await live.locator('html').getAttribute('lang'),'en');
      if(width===390) await live.getByRole("button",{name:"Open menu",exact:true}).click();
      const nav=width===390?live.getByRole("dialog"):live.locator("header nav");
      await nav.getByRole("link",{name:"All projects",exact:true}).click();
      await live.waitForURL(base+"/en/work");
      await live.locator('[data-project-card="ban-prong"] a').first().click();
      await live.waitForURL(base+"/en/ban-prong");
      assert.ok(await live.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      await live.locator('header a[hreflang="th"]:visible').click();
      await live.waitForURL(base+"/ban-prong");
      assert.equal(await live.locator("html").getAttribute("lang"),"th");
      assert.deepEqual(errors,[]);
      console.log("PASS language switch + menu + project card",width);
    }
  }
  console.log("PASS robots/sitemap/social images/404/legacy redirects",preview?"preview":"production settings");
} finally { await browser.close(); }
