const puppeteer = require("puppeteer-core");
const fs = require("fs");
(async () => {
  const br = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new",
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none"] });
  const out = "/downloads/shots4"; fs.mkdirSync(out, { recursive: true });
  const open = async (url, name) => {
    const p = await br.newPage();
    await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
    await p.goto("http://localhost:3010" + url, { waitUntil: "domcontentloaded", timeout: 30000 });
    await p.evaluate(async () => { await document.fonts.ready; });
    await new Promise(r => setTimeout(r, 800));
    return p;
  };
  const sp = await open("/search", "x");
  await sp.type(".searchbar input", "البرلمان", { delay: 25 });
  await new Promise(r => setTimeout(r, 700));
  await sp.screenshot({ path: `${out}/01-search-hits.png`, fullPage: true });
  console.log("search done");
  const d = await open("/article/docs-1", "x");
  await d.screenshot({ path: `${out}/02-documentary.png`, fullPage: true });
  const e = await open("/article/pods-1", "x");
  await e.screenshot({ path: `${out}/03-episode.png`, fullPage: true });
  console.log("media done");
  await br.close();
})();
