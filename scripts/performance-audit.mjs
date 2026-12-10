import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const output = process.argv[2] || "/tmp/portfolio-performance";
const base = process.env.PORTFOLIO_BASE_URL || "http://127.0.0.1:3107";
const chrome = process.env.CHROME_PATH || "/usr/bin/google-chrome";
const runs = Number(process.env.LIGHTHOUSE_RUNS || 3);
const allCases = [
  {name: "home-en-mobile", route: "/", device: "mobile"},
  {name: "home-de-mobile", route: "/de", device: "mobile"},
  {name: "home-en-desktop", route: "/", device: "desktop"},
  {name: "home-de-desktop", route: "/de", device: "desktop"},
  {name: "projects-en-mobile", route: "/projects", device: "mobile"},
  {name: "projects-de-desktop", route: "/de/projects", device: "desktop"},
];
const selectedCases = process.env.PERF_CASES?.split(",");
const cases = selectedCases ? allCases.filter(({name}) => selectedCases.includes(name)) : allCases;

if (Number(process.versions.node.split(".")[0]) < 22 ||
    (Number(process.versions.node.split(".")[0]) === 22 && Number(process.versions.node.split(".")[1]) < 19)) {
  throw new Error("Lighthouse 13 requires Node.js 22.19 or newer");
}
if (!Number.isInteger(runs) || runs < 1) throw new Error("LIGHTHOUSE_RUNS must be a positive integer");
if (!cases.length) throw new Error("PERF_CASES did not match a configured audit case");
mkdirSync(output, {recursive: true});

function value(report, id) { return report.audits[id]?.numericValue ?? null; }
function median(values) {
  const sorted = values.filter((value) => typeof value === "number").sort((a, b) => a - b);
  if (!sorted.length) return null;
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

const all = [];
for (const testCase of cases) {
  const samples = [];
  for (let index = 1; index <= runs; index++) {
    const reportPath = path.join(output, `${testCase.name}-${index}.json`);
    const args = [
      "node_modules/lighthouse/cli/index.js", base + testCase.route,
      "--only-categories=performance", "--output=json", `--output-path=${reportPath}`,
      "--throttling-method=simulate", "--chrome-flags=--headless --no-sandbox --disable-setuid-sandbox",
      "--quiet",
    ];
    if (testCase.device === "desktop") args.push("--preset=desktop");
    const result = spawnSync(process.execPath, args, {
      cwd: process.cwd(),
      env: {...process.env, CHROME_PATH: chrome},
      encoding: "utf8",
      timeout: 120000,
    });
    if (result.status !== 0) throw new Error(`${testCase.name} run ${index}: ${result.stderr || result.error || result.stdout}`);
    const report = JSON.parse(readFileSync(reportPath, "utf8"));
    const requests = report.audits["network-requests"]?.details?.items || [];
    const lcpNode = report.audits["lcp-breakdown-insight"]?.details?.items?.find((item) => item.type === "node");
    const sample = {
      score: Math.round(report.categories.performance.score * 100),
      fcpMs: value(report, "first-contentful-paint"),
      lcpMs: value(report, "largest-contentful-paint"),
      cls: value(report, "cumulative-layout-shift"),
      tbtMs: value(report, "total-blocking-time"),
      speedIndexMs: value(report, "speed-index"),
      interactiveMs: value(report, "interactive"),
      mainThreadMs: value(report, "mainthread-work-breakdown"),
      jsTransferBytes: requests.filter((request) => request.resourceType === "Script").reduce((sum, request) => sum + (request.transferSize || 0), 0),
      localScriptBytes: requests.filter((request) => request.resourceType === "Script" && request.url.startsWith(base)).reduce((sum, request) => sum + (request.transferSize || 0), 0),
      imageTransferBytes: requests.filter((request) => request.resourceType === "Image").reduce((sum, request) => sum + (request.transferSize || 0), 0),
      localImageBytes: requests.filter((request) => request.resourceType === "Image" && request.url.startsWith(base)).reduce((sum, request) => sum + (request.transferSize || 0), 0),
      fontTransferBytes: requests.filter((request) => request.resourceType === "Font").reduce((sum, request) => sum + (request.transferSize || 0), 0),
      cssTransferBytes: requests.filter((request) => request.resourceType === "Stylesheet").reduce((sum, request) => sum + (request.transferSize || 0), 0),
      requestCount: requests.length,
      lcpElement: lcpNode?.selector || lcpNode?.snippet || null,
    };
    samples.push(sample);
    process.stdout.write(`${testCase.name} ${index}/${runs}: score ${sample.score}, LCP ${Math.round(sample.lcpMs)} ms\n`);
  }
  const metricNames = ["score", "fcpMs", "lcpMs", "cls", "tbtMs", "speedIndexMs", "interactiveMs", "mainThreadMs", "jsTransferBytes", "localScriptBytes", "imageTransferBytes", "localImageBytes", "fontTransferBytes", "cssTransferBytes", "requestCount"];
  const medians = Object.fromEntries(metricNames.map((name) => [name, median(samples.map((sample) => sample[name]))]));
  all.push({...testCase, medians, lcpElement: samples[0].lcpElement, samples});
}
writeFileSync(path.join(output, "summary.json"), JSON.stringify({lighthouseVersion: "13.8.0", runs, base, cases: all}, null, 2));
console.log(JSON.stringify(all.map(({name, medians, lcpElement}) => ({name, medians, lcpElement})), null, 2));
