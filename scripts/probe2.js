const puppeteer = require("puppeteer-core");
(async () => {
  const br = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--disable-dev-shm-usage"] });
  const p = await br.newPage();
  await p.setViewport({ width: 1440, height: 900 });
  await p.goto("http://localhost:3010/about?theme=light", { waitUntil: "domcontentloaded" });
  await new Promise(r => setTimeout(r, 800));
  const info = await p.evaluate(() => ({
    imgs: [...document.querySelectorAll(".team img")].map(i => ({ src: i.currentSrc.split("/").pop(), w: i.clientWidth, h: i.clientHeight, nat: [i.naturalWidth, i.naturalHeight], ar: getComputedStyle(i).aspectRatio, op: getComputedStyle(i).objectPosition })),
    grid: getComputedStyle(document.querySelector(".team")).gridTemplateColumns,
    teamBox: document.querySelector(".team").getBoundingClientRect().height
  }));
  console.log(JSON.stringify(info, null, 1));
  await br.close();
})();
