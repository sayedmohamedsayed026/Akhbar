const puppeteer = require("puppeteer-core");
(async () => {
  const br = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new",
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none"] });
  const out = "/downloads/shots8";
  const targets = [["/documentaries?theme=light", "02-docs-light"], ["/about", "01-about"]];
  for (const [url, name] of targets) {
    const p = await br.newPage();
    await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
    await p.goto("http://localhost:3010" + url, { waitUntil: "domcontentloaded", timeout: 30000 });
    await p.evaluate(async () => { await document.fonts.ready; });
    await new Promise(r => setTimeout(r, 900));
    console.log(name, "theme=", await p.evaluate(() => document.documentElement.dataset.theme));
    await p.screenshot({ path: `${out}/${name}.png`, fullPage: true });
  }
  await br.close();
})();
