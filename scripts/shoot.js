const puppeteer = require("puppeteer-core");
const fs = require("fs");

const BASE = "http://localhost:3010";
const shots = [
  { name: "01-home-desktop", url: "/?lang=en&theme=dark", w: 1440, h: 900, full: true },
  { name: "02-home-mobile", url: "/?lang=en&theme=dark", w: 390, h: 844, full: true, mobile: true },
  { name: "03-documentaries", url: "/documentaries?lang=en&theme=dark", w: 1440, h: 900, full: true },
  { name: "04-documentary-detail", url: "/documentaries/nine-winters?lang=en&theme=dark", w: 1440, h: 900, full: true },
  { name: "05-episode", url: "/podcasts/field-notes/what-the-water-kept?lang=en&theme=dark", w: 1440, h: 900, full: true },
  { name: "06-sketches", url: "/sketches?lang=en&theme=dark", w: 1440, h: 900, full: true },
  { name: "07-about", url: "/about?lang=en&theme=dark", w: 1440, h: 900, full: true },
  { name: "08-search", url: "/search?q=road&lang=en&theme=dark", w: 1440, h: 900, full: true },
  { name: "09-home-arabic-rtl", url: "/?lang=ar&theme=dark", w: 1440, h: 900, full: true },
  { name: "10-documentaries-light", url: "/documentaries?lang=en&theme=light", w: 1440, h: 900, full: true },
];

(async () => {
  const browser = await puppeteer.launch({
    executablePath: "/usr/bin/google-chrome",
    headless: "new",
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none", "--force-color-profile=srgb"],
  });
  const out = "/downloads/shots";
  fs.mkdirSync(out, { recursive: true });
  for (const s of shots) {
    const page = await browser.newPage();
    await page.setViewport({ width: s.w, height: s.h, deviceScaleFactor: 2, isMobile: !!s.mobile, hasTouch: !!s.mobile });
    await page.goto(BASE + s.url, { waitUntil: "networkidle0", timeout: 45000 });
    await page.evaluate(async () => {
      await document.fonts.ready;
      document.querySelectorAll("img").forEach((i) => (i.loading = "eager"));
    });
    await new Promise((r) => setTimeout(r, 1200));
    await page.screenshot({ path: `${out}/${s.name}.png`, fullPage: s.full });
    console.log("shot", s.name);
    await page.close();
  }
  await browser.close();
})();
