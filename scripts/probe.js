const puppeteer = require("puppeteer-core");
(async () => {
  const br = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--disable-dev-shm-usage"] });
  const p = await br.newPage();
  await p.setViewport({ width: 1440, height: 900 });
  await p.goto("http://localhost:3010/about", { waitUntil: "domcontentloaded" });
  await new Promise(r => setTimeout(r, 800));
  const info = await p.evaluate(() => [...document.querySelectorAll(".team img")].map(i => {
    const cs = getComputedStyle(i);
    return { src: i.currentSrc.split("/").pop(), w: i.clientWidth, h: i.clientHeight, ar: cs.aspectRatio, of: cs.objectFit, hCss: cs.height };
  }));
  console.log(JSON.stringify(info, null, 1));
  await br.close();
})();
