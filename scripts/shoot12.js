const puppeteer = require("puppeteer-core");
(async () => {
  const br = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--disable-dev-shm-usage","--font-render-hinting=none"] });
  const p = await br.newPage();
  await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await p.goto("http://localhost:3010/about?theme=light", { waitUntil: "domcontentloaded", timeout: 30000 });
  await p.evaluate(async () => { await document.fonts.ready; });
  await new Promise(r => setTimeout(r, 1000));
  await p.screenshot({ path: "/downloads/shots9/01-about.png", fullPage: true });
  const el = await p.$(".team");
  const box = await el.boundingBox();
  await p.screenshot({ path: "/downloads/shots9/01-about-team.png", clip: { x: box.x, y: box.y - 70, width: box.width, height: box.height + 90 } });
  console.log("ok", JSON.stringify(box));
  await br.close();
})();
