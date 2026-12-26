const puppeteer = require("puppeteer-core");
const fs = require("fs");
const BASE = "http://localhost:3010";
const shots = [
  { name: "01-front-desktop", url: "/", w: 1440, h: 900, full: true },
  { name: "02-front-mobile", url: "/", w: 390, h: 844, full: true, mobile: true },
  { name: "04-section-politics", url: "/section/politics", w: 1440, h: 900, full: true },
  { name: "05-article", url: "/article/budget-q4", w: 1440, h: 900, full: true },
  { name: "06-feed", url: "/latest", w: 1440, h: 900, full: true },
  { name: "07-english-edition", url: "/en", w: 1440, h: 900, full: true },
];
(async () => {
  const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new",
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none", "--force-color-profile=srgb"] });
  const out = "/downloads/shots2"; fs.mkdirSync(out, { recursive: true });
  for (const s of shots) {
    const page = await browser.newPage();
    await page.setViewport({ width: s.w, height: s.h, deviceScaleFactor: 2, isMobile: !!s.mobile, hasTouch: !!s.mobile });
    await page.goto(BASE + s.url, { waitUntil: "networkidle0", timeout: 40000 });
    await page.evaluate(async () => { await document.fonts.ready; });
    await new Promise((r) => setTimeout(r, 900));
    await page.screenshot({ path: `${out}/${s.name}.png`, fullPage: s.full });
    if (s.name === "01-front-desktop") {
      const el = await page.$(".breaking");
      if (el) await el.screenshot({ path: `${out}/03-breaking-strip.png` });
    }
    console.log("shot", s.name);
    await page.close();
  }
  await browser.close();
})();
