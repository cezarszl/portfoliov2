import puppeteer from "puppeteer-core";

const base = process.env.PORTFOLIO_BASE_URL || "http://127.0.0.1:3107";
const origin = process.env.SITE_URL;
if (!origin) throw new Error("Set SITE_URL to the origin used for the production build.");

const paths = ["/", "/about", "/skills", "/projects", "/contact", ...Array.from({ length: 8 }, (_, index) => `/projects/${index + 1}`), "/projects/3/casestudy"];
const routePairs = paths.flatMap((path) => [path, `/de${path === "/" ? "" : path}`]);
const issues = [];
const metadataByRoute = new Map();

function expected(path) {
  return new URL(path, origin).toString();
}

const browser = await puppeteer.launch({
  headless: true,
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});

try {
  const page = await browser.newPage();
  await page.setCacheEnabled(false);
  const cdp = await page.target().createCDPSession();
  for (const route of [...routePairs, "/impressum", "/de/impressum"]) {
    await cdp.send("Network.clearBrowserCookies");
    const response = await page.goto(base + route, { waitUntil: "domcontentloaded" });
    const data = await page.evaluate(() => ({
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.getAttribute("content"),
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
      googleVerification: document.querySelector('meta[name="google-site-verification"]')?.getAttribute("content"),
      languages: Object.fromEntries([...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((link) => [link.getAttribute("hreflang"), link.getAttribute("href")])),
      openGraph: document.querySelector('meta[property="og:url"]')?.getAttribute("content"),
      openGraphTitle: document.querySelector('meta[property="og:title"]')?.getAttribute("content"),
      openGraphDescription: document.querySelector('meta[property="og:description"]')?.getAttribute("content"),
      socialImage: document.querySelector('meta[property="og:image"]')?.getAttribute("content"),
      twitterCard: document.querySelector('meta[name="twitter:card"]')?.getAttribute("content"),
      twitterTitle: document.querySelector('meta[name="twitter:title"]')?.getAttribute("content"),
      twitterDescription: document.querySelector('meta[name="twitter:description"]')?.getAttribute("content"),
      twitterImage: document.querySelector('meta[name="twitter:image"]')?.getAttribute("content"),
      icon: document.querySelector('link[rel="icon"]')?.getAttribute("href"),
      headings: document.querySelectorAll("h1").length,
      jsonLd: [...document.querySelectorAll('script[type="application/ld+json"]')].map((script) => JSON.parse(script.textContent)),
    }));
    metadataByRoute.set(route, data);
    const isLegal = route.endsWith("/impressum");
    const path = route.startsWith("/de") ? route.slice(3) || "/" : route;
    const canonical = expected(isLegal ? "/de/impressum" : route);
    const languages = isLegal ? {} : { en: expected(path), de: expected(`/de${path === "/" ? "" : path}`), "x-default": expected(path) };
    const sameUrl = (actual, wanted) => actual && new URL(actual).origin === new URL(wanted).origin && new URL(actual).pathname === new URL(wanted).pathname;
    if (response.status() !== 200 || !data.title || !data.description || !sameUrl(data.canonical, canonical) || !sameUrl(data.openGraph, canonical) || data.googleVerification !== "mudaVsZk6kY7NrTjtVS10E26Fm1fVgn4iVYhqI6kjsU" || data.openGraphTitle !== data.title || data.openGraphDescription !== data.description || !data.socialImage?.startsWith(origin) || !data.twitterCard || data.twitterTitle !== data.title || data.twitterDescription !== data.description || !data.twitterImage?.startsWith(origin) || !data.icon || data.headings !== 1 || Object.entries(languages).some(([lang, url]) => !sameUrl(data.languages[lang], url)) || Object.keys(data.languages).length !== Object.keys(languages).length) {
      issues.push({ route, status: response.status(), ...data, expectedCanonical: canonical, expectedLanguages: languages });
    }
    if ((route === "/" || route === "/de" || /^\/(de\/)?projects\/\d+$/.test(route)) && !data.jsonLd.length) issues.push({ route, kind: "missing-json-ld" });
  }
  for (const path of paths) {
    const english = metadataByRoute.get(path);
    const german = metadataByRoute.get(`/de${path === "/" ? "" : path}`);
    if (english.title === german.title && english.description === german.description) issues.push({ kind: "unlocalized-metadata", path });
  }
  for (const route of ["/projects/8", "/de/projects/8"]) {
    const data = metadataByRoute.get(route);
    if (!data.title.includes("FitJournal AI") || !data.description.includes("FitJournal AI") || !data.socialImage?.endsWith("FitJournalAI-social.png") || !data.jsonLd.some((entry) => entry.codeRepository === "https://github.com/cezarszl/fitjournal-ai")) issues.push({ kind: "fitjournal-metadata", route, data });
  }

  const sitemapResponse = await fetch(base + "/sitemap.xml");
  const sitemap = await sitemapResponse.text();
  const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  const expectedLocations = [...routePairs.filter((route) => route !== "/impressum").map(expected), expected("/de/impressum")];
  if (sitemapResponse.status !== 200 || locations.length !== expectedLocations.length || expectedLocations.some((url) => !locations.includes(url)) || sitemap.includes("<lastmod>")) issues.push({ kind: "sitemap", status: sitemapResponse.status, locations });
  const sitemapEntries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => match[1]);
  for (const entry of sitemapEntries) {
    const location = entry.match(/<loc>(.*?)<\/loc>/)?.[1];
    const languages = [...entry.matchAll(/hreflang="(.*?)" href="(.*?)"/g)].map((match) => [match[1], match[2]]);
    const expectedCount = location === expected("/de/impressum") ? 0 : 3;
    if (languages.length !== expectedCount) issues.push({ kind: "sitemap-alternates", location, languages });
  }
  const robotsResponse = await fetch(base + "/robots.txt");
  const robots = await robotsResponse.text();
  if (robotsResponse.status !== 200 || !robots.includes(`Sitemap: ${expected("/sitemap.xml")}`)) issues.push({ kind: "robots", status: robotsResponse.status, robots });
  for (const route of ["/en", "/en/about", "/de/"]) {
    const response = await fetch(base + route, { redirect: "manual" });
    if (![307, 308].includes(response.status)) issues.push({ kind: "duplicate-locale-url", route, status: response.status });
  }

  for (const route of ["/projects/99", "/de/projects/99", "/projects/2/casestudy"]) {
    const response = await page.goto(base + route, { waitUntil: "domcontentloaded" });
    const noindex = await page.$eval('meta[name="robots"]', (element) => element.getAttribute("content")).catch(() => null);
    if (response.status() !== 404 || !noindex?.includes("noindex")) issues.push({ kind: "invalid-route", route, status: response.status(), noindex });
  }
  console.log(JSON.stringify({ checkedPages: routePairs.length + 2, sitemapUrls: locations.length, issues }, null, 2));
} finally {
  await browser.close();
}

if (issues.length) process.exitCode = 1;
