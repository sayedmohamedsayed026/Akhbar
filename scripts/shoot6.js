const puppeteer = require("puppeteer-core");
const fs = require("fs");
(async () => {
  const br = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new",
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none"] });
  const out = "/downloads/shots5"; fs.mkdirSync(out, { recursive: true });
  const go = async (url, name, w = 1440, mobile = false, full = true) => {
    const p = await br.newPage();
    await p.setViewport({ width: w, height: 900, deviceScaleFactor: 2, isMobile: mobile, hasTouch: mobile });
    await p.goto("http://localhost:3010" + url, { waitUntil: "domcontentloaded", timeout: 30000 });
    await p.evaluate(async () => { await document.fonts.ready; });
    await new Promise(r => setTimeout(r, 800));
    await p.screenshot({ path: `${out}/${name}.png`, fullPage: full });
    console.log("shot", name); return p;
  };
  await go("/", "01-home-ar");
  await go("/", "02-home-mobile-ar", 390, true);
  await go("/documentaries", "03-documentaries");
  await go("/documentaries/nine-winters", "04-doc-detail");
  await go("/podcasts/field-notes/quiet-frequency", "05-episode");
  await go("/sketches", "06-sketches");
  await go("/about", "07-about");
  const s = await go("/search", "08-search");
  await s.type(".sbox input", "الحجر", { delay: 30 });
  await new Promise(r => setTimeout(r, 700));
  await s.screenshot({ path: `${out}/08-search.png`, fullPage: true });
  await go("/?lang=en", "09-home-en");
  await go("/documentaries?theme=light", "10-docs-light");
  await br.close();
})();
