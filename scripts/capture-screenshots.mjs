import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';

const output = process.argv[2] || '/tmp/portfolio-screenshots';
const base = process.env.PORTFOLIO_BASE_URL || 'http://127.0.0.1:3107';
const chrome = process.env.CHROME_PATH || '/usr/bin/google-chrome';
fs.mkdirSync(output, {recursive: true});

(async () => {
  const browser = await puppeteer.launch({headless: true, executablePath: chrome, args: ['--no-sandbox', '--disable-setuid-sandbox']});
  const results = [];
  for (const {name, route, width} of [
    {name: 'home-mobile', route: '/de', width: 320},
    {name: 'about-mobile', route: '/de/about', width: 375},
    {name: 'projects-desktop', route: '/de/projects', width: 1440},
    {name: 'projects-mobile', route: '/de/projects', width: 320},
    {name: 'fitjournal-detail-mobile', route: '/de/projects/8', width: 375},
    {name: 'fitjournal-detail-desktop', route: '/de/projects/8', width: 1440},
    {name: 'project-detail-desktop', route: '/de/projects/3', width: 1440},
    {name: 'legal-mobile', route: '/de/impressum', width: 375},
  ]) {
    const page = await browser.newPage();
    await page.setCacheEnabled(false);
    await page.setViewport({width, height: 900, deviceScaleFactor: 1});
    await page.emulateMediaFeatures([{name: 'prefers-reduced-motion', value: 'reduce'}]);
    const cdp = await page.target().createCDPSession();
    await cdp.send('Network.enable');
    const scripts = new Map();
    cdp.on('Network.responseReceived', event => {
      if (event.type === 'Script' && event.response.url.startsWith(base + '/_next/static/')) scripts.set(event.requestId, {url: event.response.url, bytes: 0});
    });
    cdp.on('Network.loadingFinished', event => {
      if (scripts.has(event.requestId)) scripts.get(event.requestId).bytes = event.encodedDataLength;
    });
    const response = await page.goto(base + route, {waitUntil: 'domcontentloaded'});
    await page.waitForFunction(() => document.fonts.status === 'loaded' && Object.keys(document.querySelector('button[aria-controls="primary-navigation"]') || {}).some(key => key.startsWith('__reactProps')));
    await new Promise(resolve => setTimeout(resolve, 600));
    await page.screenshot({path: path.join(output, name + '.png'), fullPage: true});
    const scriptList = [...scripts.values()];
    results.push({name, route, width, status: response.status(), scriptCount: scriptList.length, scriptBytes: scriptList.reduce((sum, script) => sum + script.bytes, 0), scriptUrls: scriptList.map(script => script.url.replace(base, ''))});
    await page.close();
  }
  fs.writeFileSync(path.join(output, 'metrics.json'), JSON.stringify(results, null, 2));
  console.log(JSON.stringify(results.map(({name, scriptCount, scriptBytes}) => ({name, scriptCount, scriptBytes})), null, 2));
  await browser.close();
})().catch(error => {console.error(error); process.exitCode = 1;});
