// Check the built pages in a real browser against the app's own puzzle.
const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  http = require("node:http"),
  path = require("node:path"),
  { chromium } = require("playwright");
const root = path.resolve(__dirname, ".."),
  app = path.resolve(process.argv[2] || "../mahjwise"),
  shots = process.argv[3];
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".pdf": "application/pdf", ".png": "image/png", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => {
  let f = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (f.endsWith("/")) f += "index.html";
  if (!f.startsWith(root) || !fs.existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": types[path.extname(f)] || "text/plain" }).end(fs.readFileSync(f));
});
(async () => {
  await new Promise((r) => server.listen(0, r));
  const base = "http://localhost:" + server.address().port;
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, permissions: ["clipboard-read", "clipboard-write"] });
  const errors = [];
  const open = async (url) => {
    const p = await context.newPage();
    p.on("pageerror", (e) => errors.push(url + " " + e));
    p.on("response", (r) => r.status() >= 400 && errors.push(r.status() + " " + r.url()));
    p.on("request", (r) => !r.url().startsWith(base) && !r.url().startsWith("file:") && !r.url().startsWith("data:") && errors.push("outside request " + r.url()));
    await p.goto(url.startsWith("file:") ? url : base + url);
    return p;
  };
  const shot = (p, name, full = true) => shots && p.screenshot({ path: path.join(shots, name + ".png"), fullPage: full });

  // The web and the app must choose identical questions and answer order.
  const game = await open("file://" + path.join(app, "game/index.html"));
  const p = await open("/daily/");
  const days = Array.from({ length: 400 }, (_, i) => 20800 + i);
  assert.deepEqual(
    await p.evaluate((d) => d.map((x) => window.wiseDailySet(x)), days),
    await game.evaluate((d) => d.map((x) => dailySet(x, 0)), days),
  );
  await game.close();

  // Answer all five, with one wrong try, then share.
  const day = await p.evaluate(() => Math.floor(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()) / 864e5));
  const answers = await p.evaluate((d) => window.wiseDailySet(d).map((q) => q.answer), day);
  await p.waitForTimeout(300);
  await shot(p, "daily");
  for (const [i, a] of answers.entries()) {
    assert(await p.locator('[data-do="check"]').isDisabled());
    if (i === 1) {
      await p.click('[data-pick="' + ((a + 1) % 3) + '"]');
      await p.click('[data-do="check"]');
      await shot(p, "wrong");
      await p.click('[data-do="retry"]');
    }
    await p.click('[data-pick="' + a + '"]');
    await p.click('[data-do="check"]');
    if (i === 0) await shot(p, "right");
    await p.click('[data-do="next"]');
  }
  assert.equal(await p.locator("#puzzle h2").innerText(), "4 of 5 on your own");
  await p.evaluate(() => Object.defineProperty(navigator, "share", { value: undefined, configurable: true }));
  await p.click('[data-do="share"]');
  assert.equal(
    await p.evaluate(() => navigator.clipboard.readText()),
    "Mahjwise Daily · Beginner · 4/5\n⭐☆⭐⭐⭐\nhttps://help.playmahjwise.com/daily/?d=" + day + "-0",
  );
  await shot(p, "done");
  await p.reload();
  assert.equal(await p.locator("#puzzle h2").innerText(), "4 of 5 on your own");
  await p.close();

  // Shared, expired and malformed links.
  const s = await open("/daily/?d=" + (day - 2) + "-2");
  assert.match(await s.locator(".note").innerText(), /Advanced puzzle.*part of Pro/);
  assert.equal(await s.locator("#open").getAttribute("href"), "mahjwise:///?daily=" + (day - 2) + "-2");
  await shot(s, "shared");
  await s.goto(base + "/daily/?d=" + (day - 90) + "-0");
  assert.match(await s.locator(".note").innerText(), /closed/);
  assert(await s.locator("#open").isHidden());
  await s.goto(base + "/daily/?d=%3Cscript%3E");
  assert.equal(await s.locator(".note").count(), 0);
  await s.close();

  // The puzzle still runs when another site's frame blocks storage.
  const e = await open("/daily/");
  await e.addInitScript(() => Object.defineProperty(window, "localStorage", { get() { throw new Error("blocked"); } }));
  await e.goto(base + "/embed/");
  await e.click("[data-pick]");
  await e.click('[data-do="check"]');
  assert(await e.locator('[data-do="next"],[data-do="retry"]').count());
  await e.close();

  // Every question must fit the 680px frame that teachers paste.
  const f = await open("/embed/");
  for (const width of [320, 460]) {
    await f.setViewportSize({ width, height: 680 });
    for (let d = day - 29; d <= day; d++) {
      await f.goto(base + "/embed/?d=" + d + "-0");
      for (let i = 0; i < 5; i++) {
        const h = await f.evaluate(() => document.documentElement.scrollHeight);
        if (h > 680) errors.push("embed is " + h + "px tall at " + width + ", day " + d + " question " + (i + 1));
        if (await f.locator('[data-do="share"]').count()) break;
        const a = await f.evaluate(([d, i]) => window.wiseDailySet(d)[i].answer, [d, i]);
        await f.click('[data-pick="' + a + '"]');
        await f.click('[data-do="check"]');
        await f.click('[data-do="next"]');
      }
    }
  }
  await shot(f, "embed-done", false);
  await f.close();

  // Pages load cleanly, links resolve and nothing scrolls sideways.
  const urls = [...fs.readFileSync(path.join(root, "sitemap.xml"), "utf8").matchAll(/<loc>https:\/\/[^/]+(.*?)<\/loc>/g)].map((m) => m[1]);
  for (const url of urls) {
    const g = await open(url);
    await g.waitForTimeout(200);
    for (const width of [320, 390, 1100]) {
      await g.setViewportSize({ width, height: 844 });
      assert(await g.evaluate(() => document.documentElement.scrollWidth <= innerWidth), url + " overflows at " + width);
      if (width === 390) await shot(g, "page" + url.replaceAll("/", "-"));
    }
    for (const link of await g.evaluate(() => [...document.querySelectorAll("a[href]")].map((a) => a.href)))
      if (link.startsWith(base)) assert((await context.request.get(link)).ok(), link + " is broken on " + url);
    await g.close();
  }
  await browser.close();
  server.close();
  assert.deepEqual(errors, []);
  console.log("All page and puzzle checks passed for", urls.length, "pages");
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
