const puppeteer = require("puppeteer-core");
(async () => {
  const br = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new",
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none"] });
  const out = "/downloads/shots6"; require("fs").mkdirSync(out, { recursive: true });
  const go = async (url, name, w = 1440) => {
    const p = await br.newPage();
    await p.setViewport({ width: w, height: 900, deviceScaleFactor: 2 });
    await p.goto("http://localhost:3010" + url, { waitUntil: "domcontentloaded", timeout: 30000 });
    await p.evaluate(async () => { await document.fonts.ready; });
    await new Promise(r => setTimeout(r, 900));
    await p.screenshot({ path: `${out}/${name}.png`, fullPage: true });
    console.log("shot", name);
  };
  await go("/documentaries/nine-winters", "01-doc-detail");
  await go("/podcasts/field-notes/quiet-frequency", "02-episode");
  await go("/documentaries?theme=light", "03-docs-light");
  await go("/about", "04-about");
  await br.close();
})();
