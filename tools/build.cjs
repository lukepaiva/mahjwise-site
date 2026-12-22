// Generate the public puzzle and guide pages from the app's own questions and drawings.
const fs = require("node:fs"),
  path = require("node:path"),
  { chromium } = require("playwright");
const app = path.resolve(process.argv[2] || "../mahjwise"),
  out = path.resolve(__dirname, ".."),
  SITE = "https://help.playmahjwise.com",
  STORE = "https://apps.apple.com/app/id6847734086";
const write = (f, s) => {
  fs.mkdirSync(path.dirname(path.join(out, f)), { recursive: true });
  fs.writeFileSync(path.join(out, f), s);
};
const read = (f) => fs.readFileSync(path.join(__dirname, f), "utf8");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto("file://" + path.join(app, "game/index.html"));
  const data = await page.evaluate(() => {
    const all = "d1 d2 d3 d4 d5 d6 d7 d8 d9 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3 c4 c5 c6 c7 c8 c9 n e w s r g z f j".split(" ");
    const pool = daily.concat(
      course.slice(0, 3).flatMap((c) => c[3].filter((q) => q.opts && !Array.isArray(q.answer))),
    );
    return {
      pool,
      all: Object.fromEntries(all.map((t) => [t, tile(t)])),
      names: Object.fromEntries(all.map((t) => [t, MW.name(t)])),
      jade: Object.fromEntries(["ask", "tip", "think", "yay", "medal", "hello"].map((p) => [p, jadeDragon(p)])),
      line: MW.card[0].line,
      suit: MW.suits[MW.card[0].s],
    };
  });
  const used = new Set(
    data.pool.flatMap((q) => [...(q.tiles ? q.opts : []), ...(q.art && q.art !== "line" ? q.art.split(" ") : [])]),
  );
  const puzzle = {
    pool: data.pool,
    tiles: Object.fromEntries([...used].map((t) => [t, data.all[t]])),
    names: Object.fromEntries([...used].map((t) => [t, data.names[t]])),
    jade: data.jade,
    line: '<div class="pattern"><small>Our practice line</small><strong>' + data.line + "</strong><small>" + data.suit + " and Flowers</small></div>",
  };
  write("play/puzzle.js", "const DATA=" + JSON.stringify(puzzle) + ";\n" + read("puzzle.js"));
  write("play/site.css", read("site.css"));
  for (const f of ["display.woff2", "body.woff2", "fraunces-license.txt", "outfit-license.txt", "icon192.png"])
    fs.copyFileSync(path.join(app, "game/assets", f), path.join(out, "play", f));

  const head = (p, extra = "") =>
    `<!DOCTYPE html>
<html lang="en"${p.embed ? ' class="embedded"' : ""}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title}</title>
<meta name="description" content="${p.desc}">
${p.embed ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE}/${p.path}/">
<meta name="apple-itunes-app" content="app-id=6847734086">
<meta property="og:title" content="${p.og || p.title}"><meta property="og:description" content="${p.desc}">
<meta property="og:type" content="website"><meta property="og:url" content="${SITE}/${p.path}/">
<meta property="og:image" content="${SITE}/play/share.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">`}
<link rel="icon" href="/play/icon192.png"><link rel="stylesheet" href="/play/site.css">${extra}</head>`;
  const nav = `<nav class="nav" aria-label="Main"><a href="/learn/">Mahjwise</a><a href="/daily/">Daily puzzle</a><a href="/learn/">Guides</a><a href="/teachers/">For teachers</a></nav>`;
  const foot = `<footer class="site"><a href="/">Support</a><a href="/privacy.html">Privacy</a><a href="${STORE}">App Store</a><p>Mahjwise is not affiliated with the National Mah Jongg League, Inc.</p></footer>`;
  const pages = require("./pages.cjs")((s) => '<div class="row">' + s.split(" ").map((t) => data.all[t]).join("") + "</div>");
  for (const p of pages)
    write(
      p.path + "/index.html",
      head(p) + `
<body><a class="skip" href="#main">Skip to content</a>${nav}<main id="main"><h1>${p.h1}</h1>
${p.body}
${p.nocta ? "" : `<div class="cta"><h2>Practice before your next game</h2><p>Mahjwise is an iPhone app with short lessons, a daily puzzle and a practice table. The first five lessons are free.</p><a class="button primary" href="${STORE}">Get Mahjwise for iPhone</a></div>`}
</main>${foot}</body></html>
`,
    );
  write(
    "daily/index.html",
    head({
      path: "daily",
      title: "Daily American Mahjong puzzle, free | Mahjwise",
      og: "Can you beat my mahjong puzzle?",
      desc: "Five quick American Mahjong questions, new every day. Free in your browser, with no sign-up.",
    }) + `
<body class="play">${nav}<main id="main"><h1>Daily mahjong puzzle</h1><p>Five quick questions, new every day.</p>
<div id="puzzle"></div><noscript><p>The puzzle needs JavaScript. You can also play it in the <a href="${STORE}">iPhone app</a>.</p></noscript>
<p><a id="open" hidden href="mahjwise:///">Already have the app? Open this puzzle there</a></p></main>${foot}<script src="/play/puzzle.js"></script></body></html>
`,
  );
  write(
    "embed/index.html",
    head({ embed: true, title: "Daily mahjong puzzle by Mahjwise", desc: "Five quick American Mahjong questions, new every day." }) + `
<body class="play"><main><div id="puzzle"></div><p class="by">Daily puzzle by <a href="${SITE}/daily/" target="_blank" rel="noopener">Mahjwise</a></p></main><script src="/play/puzzle.js"></script></body></html>
`,
  );
  const urls = ["", "daily/", ...pages.map((p) => p.path + "/")];
  write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map((u) => `<url><loc>${SITE}/${u}</loc></url>`).join("\n") + "\n</urlset>\n");
  write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);

  // The picture that Messages, Facebook and Instagram show beside a shared link.
  const font = (f) => "data:font/woff2;base64," + fs.readFileSync(path.join(app, "game/assets", f)).toString("base64");
  await page.setViewportSize({ width: 1200, height: 630 });
  await page.setContent(`<style>@font-face{font-family:Fraunces;src:url(${font("display.woff2")});font-weight:100 900}@font-face{font-family:Outfit;src:url(${font("body.woff2")});font-weight:100 900}
*{box-sizing:border-box;margin:0}svg *{animation:none!important}body{width:1200px;height:630px;background:#fff6ce;color:#03492c;font:500 36px/1.35 Outfit;display:grid;grid-template-columns:660px 1fr;align-items:center;padding:0 70px}
h1{font:800 82px/1.02 Fraunces;letter-spacing:-.02em;margin-bottom:22px}.t{display:flex;gap:16px;margin-top:36px}.t svg{width:104px}.j svg{width:430px}</style>
<div><h1>Can you get<br>all five?</h1><p>The free daily American Mahjong puzzle from Mahjwise</p><div class="t">${["b1", "d5", "c3", "g"].map((t) => data.all[t]).join("")}</div></div><div class="j">${data.jade.hello}</div>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(out, "play/share.png") });
  await browser.close();
  console.log("Built", urls.length + 1, "pages with", data.pool.length, "questions");
})();
