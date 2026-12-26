const puppeteer = require("puppeteer-core");
const fs = require("fs");
const B = "http://localhost:3010";
(async () => {
  const br = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new",
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none"] });
  const out = "/downloads/shots3"; fs.mkdirSync(out, { recursive: true });
  const go = async (url, name, w = 1440, mobile = false) => {
    const p = await br.newPage();
    await p.setViewport({ width: w, height: 900, deviceScaleFactor: 2, isMobile: mobile, hasTouch: mobile });
    await p.goto(B + url, { waitUntil: "domcontentloaded", timeout: 30000 });
    await p.evaluate(async () => { await document.fonts.ready; });
    await new Promise(r => setTimeout(r, 900));
    await p.screenshot({ path: `${out}/${name}.png`, fullPage: true });
    console.log("shot", name); return p;
  };
  await go("/section/politics", "01-section-four");
  await go("/section/arts", "02-section-two");
  const sp = await go("/search", "03-search");
  await sp.type(".searchbar input", "البرلمان", { delay: 30 });
  await new Promise(r => setTimeout(r, 600));
  await sp.screenshot({ path: `${out}/03-search.png`, fullPage: true });
  console.log("typed search");
  await go("/en/section/sport", "04-en-section");
  await go("/article/docs-1", "05-media-page");
  await br.close();
})();
