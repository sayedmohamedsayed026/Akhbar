const puppeteer = require("puppeteer-core");
(async () => {
  const br = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new",
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none"] });
  const out = "/downloads/shots7"; require("fs").mkdirSync(out, { recursive: true });
  for (const [url, name] of [["/about", "01-about"], ["/documentaries?theme=light", "02-docs-light"]]) {
    const p = await br.newPage();
    await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
    await p.goto("http://localhost:3010" + url, { waitUntil: "domcontentloaded", timeout: 30000 });
    await p.evaluate(async () => { await document.fonts.ready; });
    await new Promise(r => setTimeout(r, 900));
    await p.screenshot({ path: `${out}/${name}.png`, fullPage: true });
    console.log("shot", name);
  }
  await br.close();
})();
