import puppeteer from "puppeteer-core";

const base = process.env.PORTFOLIO_BASE_URL || "http://127.0.0.1:3107";
const chrome = process.env.CHROME_PATH || "/usr/bin/google-chrome";
const widths = process.env.BROWSER_WIDTHS?.split(",").map(Number) || [320, 375, 400, 768, 1024, 1440];
const routes = [
  "/", "/de", "/projects", "/de/projects", "/about", "/de/about",
  "/skills", "/de/skills", "/contact", "/de/contact",
  "/impressum", "/de/impressum",
  ...Array.from({length: 8}, (_, index) => `/projects/${index + 1}`),
  ...Array.from({length: 8}, (_, index) => `/de/projects/${index + 1}`),
  "/projects/3/casestudy", "/de/projects/3/casestudy",
];
const issues = [];

async function hydrated(page) {
  await page.waitForFunction(() =>
    Object.keys(document.querySelector('button[aria-controls="primary-navigation"]') || {})
      .some((key) => key.startsWith("__reactProps")), {timeout: 15000});
}

async function visit(page, route) {
  const response = await page.goto(base + route, {waitUntil: "domcontentloaded", timeout: 30000});
  if (!await page.$("main")) issues.push({kind: "missing-main", route, status: response.status()});
  await hydrated(page);
  return response;
}

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    executablePath: chrome,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  try {
    const page = await browser.newPage();
    await page.setCacheEnabled(false);
    const cdp = await page.target().createCDPSession();
    let checkingInvalid = false;
    let abortedPrefetches = 0;
    page.on("pageerror", (error) => issues.push({kind: "pageerror", message: error.message}));
    page.on("console", (message) => {
      if (!checkingInvalid && message.type() === "error") issues.push({kind: "console", message: message.text()});
    });
    page.on("response", (response) => {
      if (!checkingInvalid && response.url().startsWith(base) && response.status() >= 400) {
        issues.push({kind: "response", status: response.status(), url: response.url()});
      }
    });
    page.on("requestfailed", (request) => {
      if (!request.url().startsWith(base)) return;
      if (request.resourceType() === "fetch" && request.failure()?.errorText === "net::ERR_ABORTED") {
        abortedPrefetches++;
        return;
      }
      issues.push({kind: "requestfailed", url: request.url(), type: request.resourceType(), error: request.failure()?.errorText});
    });

    let viewportChecks = 0;
    for (const width of widths) {
      await page.setViewport({width, height: 900});
      for (const route of routes) {
        await cdp.send("Network.clearBrowserCookies");
        const response = await visit(page, route);
        await new Promise((resolve) => setTimeout(resolve, 150));
        const data = await page.evaluate(() => ({
          lang: document.documentElement.lang,
          scrollWidth: document.documentElement.scrollWidth,
          viewport: innerWidth,
          portraitAlt: document.querySelector('main img[src*="profile.webp"], main img[src*="about.webp"]')?.getAttribute("alt"),
          caseStudyLogoAlt: document.querySelector('main img[src*="moviescope_logo.webp"]')?.getAttribute("alt"),
        }));
        viewportChecks++;
        if (response.status() !== 200 || data.scrollWidth > width || data.lang !== (route.startsWith("/de") ? "de" : "en")) {
          issues.push({kind: "viewport", width, route, status: response.status(), ...data});
        }
        if (["/", "/de", "/about", "/de/about"].includes(route) && data.portraitAlt !== (route.startsWith("/de") ? "Porträt von Cezary Szal" : "Portrait of Cezary Szal")) {
          issues.push({kind: "portrait-alt", width, route, alt: data.portraitAlt});
        }
        if (route.endsWith("/projects/3/casestudy") && data.caseStudyLogoAlt !== (route.startsWith("/de") ? "MovieScope-Logo" : "MovieScope logo")) {
          issues.push({kind: "case-study-alt", width, route, alt: data.caseStudyLogoAlt});
        }
      }
    }

    await page.setViewport({width: 320, height: 900});
    await visit(page, "/de/about");
    for (let index = 0; index < 5; index++) {
      await page.keyboard.press("Tab");
      if (await page.evaluate(() => document.activeElement?.matches('button[aria-controls="primary-navigation"]'))) break;
    }
    const menuFocusVisible = await page.$eval('button[aria-controls="primary-navigation"]', (element) => element.matches(":focus-visible"));
    await page.keyboard.press("Enter");
    const menuOpen = await page.$eval('button[aria-controls="primary-navigation"]', (element) => element.getAttribute("aria-expanded"));
    await new Promise((resolve) => setTimeout(resolve, 450));
    await page.click('#primary-navigation a[href="/de/projects"]');
    await page.waitForFunction(() => location.pathname === "/de/projects");
    const menuClosed = await page.$eval('button[aria-controls="primary-navigation"]', (element) => element.getAttribute("aria-expanded"));
    if (!menuFocusVisible || menuOpen !== "true" || menuClosed !== "false") issues.push({kind: "mobile-menu", menuFocusVisible, menuOpen, menuClosed});

    const firstCardLabel = await page.$eval('.flip-card-front', (element) => element.getAttribute('aria-label'));
    if (!firstCardLabel?.includes('FitJournal AI')) issues.push({kind: "featured-project-order", firstCardLabel});

    const card = await page.$('button[aria-label^="Details für QuickShop"]');
    await card.focus();
    await page.keyboard.press("Enter");
    await new Promise((resolve) => setTimeout(resolve, 750));
    const cardState = await page.evaluate(() => ({
      backVisible: document.querySelector('a[href="/de/projects/1"]')?.tabIndex === 0,
      focusVisible: document.activeElement?.matches(":focus-visible"),
      scrollWidth: document.documentElement.scrollWidth,
    }));
    if (!cardState.backVisible || !cardState.focusVisible || cardState.scrollWidth > 320) issues.push({kind: "keyboard-card", ...cardState});
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await page.waitForFunction(() => location.pathname === "/de/projects/1");

    await visit(page, "/de/projects");
    const chatCard = await page.$('button[aria-label^="Details für Chat App"]');
    await chatCard.click();
    await new Promise((resolve) => setTimeout(resolve, 750));
    const chatDemoCount = await chatCard.evaluate((element) => [...element.closest(".flip-card-inner").querySelectorAll("a")].filter((link) => link.textContent.trim() === "Demo").length);
    await visit(page, "/de/projects/6");
    const detailDemoCount = await page.evaluate(() => [...document.querySelectorAll("h3")].filter((element) => element.textContent.trim() === "Demo").length);
    if (chatDemoCount || detailDemoCount) issues.push({kind: "missing-demo", chatDemoCount, detailDemoCount});

    for (const [route, destination] of [["/", "/contact"], ["/de", "/de/contact"], ["/about", "/contact"], ["/de/about", "/de/contact"]]) {
      await cdp.send("Network.clearBrowserCookies");
      await visit(page, route);
      const cvLinks = await page.evaluate(() => [...document.querySelectorAll('main a')].filter((link) => /CV|Lebenslauf/.test(link.textContent || '')).map((link) => link.getAttribute('href')));
      if (cvLinks.length !== 1 || cvLinks[0] !== destination) issues.push({kind: "cv-fallback", route, cvLinks, destination});
    }

    for (const id of [1, 2, 4, 5, 6, 7]) {
      await visit(page, `/projects/${id}`);
      const links = await page.evaluate(() => [...document.querySelectorAll("main a[href^='http']")].map((link) => link.getAttribute("href")));
      if (links.some((href) => href?.includes("herokuapp.com") || href?.includes("quickshop-frontend-vite.vercel.app") || href?.includes("github.com/cezarszl/Meet-App") || href?.includes("github.com/cezarszl/chatapp") || href?.includes("github.com/cezarszl/MovieScope-client-Angular") || href?.includes("cezarszl.github.io"))) issues.push({kind: "unavailable-project-link", id, links});
    }
    await visit(page, "/de/projects/8");
    const fitJournal = await page.evaluate(() => ({
      demo: !!document.querySelector('main a[href="https://fitjournal-ai.vercel.app/demo"]'),
      source: !!document.querySelector('main a[href="https://github.com/cezarszl/fitjournal-ai"]'),
      graphic: !!document.querySelector('main img[alt="Projektgrafik zu FitJournal AI"]'),
      privacy: document.querySelector("main")?.textContent?.includes("fiktive Daten"),
    }));
    if (Object.values(fitJournal).some((value) => !value)) issues.push({kind: "fitjournal-detail", fitJournal});

    await visit(page, "/de/projects/3");
    await page.focus('button[aria-label="Zu Englisch wechseln"]');
    await page.keyboard.press("Enter");
    await page.waitForFunction(() => location.pathname === "/projects/3");
    const englishLang = await page.evaluate(() => document.documentElement.lang);
    const image = await page.$("[data-rmiz-content] img");
    await image.click();
    const zoomOpen = await page.$("[data-rmiz-modal][open]");
    if (!zoomOpen) issues.push({kind: "image-zoom"});
    await page.keyboard.press("Escape");
    await page.waitForFunction(() => !document.querySelector("[data-rmiz-modal][open]"));
    await page.click('button[aria-label="Switch to German"]');
    await page.waitForFunction(() => location.pathname === "/de/projects/3");
    const germanLang = await page.evaluate(() => document.documentElement.lang);
    const activeNav = await page.$eval('#primary-navigation a[aria-current="page"]', (element) => element.getAttribute("href"));
    if (englishLang !== "en" || germanLang !== "de" || activeNav !== "/de/projects") issues.push({kind: "language-navigation", englishLang, germanLang, activeNav});
    await visit(page, "/de/projects/3/casestudy");
    await page.click('button[aria-label="Zu Englisch wechseln"]');
    await page.waitForFunction(() => location.pathname === "/projects/3/casestudy");

    await visit(page, "/de/contact");
    const form = await page.evaluate(() => ({
      action: document.querySelector("form")?.getAttribute("action"),
      fields: [...document.querySelectorAll("form [name]")].map((element) => element.getAttribute("name")),
      decorativeIconsHidden: [...document.querySelectorAll("main .space-y-4 svg")].every((icon) => icon.getAttribute("aria-hidden") === "true"),
    }));
    if (!form.action?.includes("web3forms.com") || !["name", "email", "message"].every((field) => form.fields.includes(field)) || !form.decorativeIconsHidden) issues.push({kind: "contact-form", ...form});

    await page.goto(base + "/de", {waitUntil: "domcontentloaded"});
    await page.waitForSelector("#tsparticles canvas", {timeout: 10000});
    const offscreenAutoplay = await page.evaluate(() => [...document.querySelectorAll(".swiper")].map((element) => element.swiper?.autoplay?.running ?? false));
    if (offscreenAutoplay.some(Boolean)) issues.push({kind: "offscreen-swiper", offscreenAutoplay});
    await page.$eval(".swiper", (element) => element.scrollIntoView());
    await page.waitForFunction(() => [...document.querySelectorAll(".swiper")].some((element) => element.swiper?.autoplay?.running));
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForFunction(() => [...document.querySelectorAll(".swiper")].every((element) => !element.swiper?.autoplay?.running));
    await visit(page, "/de/skills");
    await page.waitForFunction(() => [...document.querySelectorAll(".swiper")].length === 2);
    const autoplay = await page.evaluate(() => [...document.querySelectorAll(".swiper")].map((element) => element.swiper?.autoplay?.running ?? false));
    if (!autoplay.every(Boolean)) issues.push({kind: "swiper-autoplay", autoplay});

    await page.emulateMediaFeatures([{name: "prefers-reduced-motion", value: "reduce"}]);
    await visit(page, "/de");
    await page.waitForFunction(() => document.querySelector("main h1")?.parentElement?.textContent?.includes("Full-Stack"), {timeout: 5000});
    const reduced = await page.evaluate(() => ({particles: !!document.querySelector("#tsparticles"), text: document.querySelector("main h1")?.parentElement?.textContent?.includes("Full-Stack")}));
    await visit(page, "/de/skills");
    const reducedAutoplay = await page.evaluate(() => [...document.querySelectorAll(".swiper")].map((element) => element.swiper?.autoplay?.running ?? false));
    if (reduced.particles || !reduced.text || reducedAutoplay.some(Boolean)) issues.push({kind: "reduced-motion", reduced, reducedAutoplay});

    checkingInvalid = true;
    for (const route of ["/projects/nope", "/projects/3abc", "/projects/2/casestudy", "/de/projects/99"]) {
      const response = await page.goto(base + route, {waitUntil: "domcontentloaded"});
      if (response.status() !== 404) issues.push({kind: "invalid-route", route, status: response.status()});
    }
    console.log(JSON.stringify({viewportChecks, abortedPrefetches, menuFocusVisible, menuOpen, menuClosed, cardState, autoplay, reduced, reducedAutoplay, issues}, null, 2));
  } finally {
    await browser.close();
  }
  if (issues.length) process.exitCode = 1;
})().catch((error) => {console.error(error); process.exitCode = 1;});
