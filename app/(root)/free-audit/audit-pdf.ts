import { AuditResult, PageSpeedResult } from "@/types/audit";

const esc = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const NAVY = "#0B2E5C";
const BLUE = "#164B9F";
const RED = "#D71F2B";

const scoreColor = (score: number) =>
  score >= 80 ? "#16a34a" : score >= 55 ? "#d97706" : RED;

const grade = (score: number) =>
  score >= 90
    ? "Excellent"
    : score >= 80
      ? "Good"
      : score >= 55
        ? "Needs Improvement"
        : "Poor";

/** Why each check matters + how to fix it, shown in the detailed report. */
const CHECK_GUIDE: Record<string, { why: string; fix: string }> = {
  https: {
    why: "HTTPS encrypts visitor data and is a confirmed Google ranking signal. Browsers warn users away from non-HTTPS sites.",
    fix: "Install an SSL certificate (free via Let's Encrypt) and redirect all HTTP traffic to HTTPS.",
  },
  title: {
    why: "The title tag is the clickable headline in Google results and a primary relevance signal.",
    fix: "Write a unique 30–60 character title per page: main keyword first, then your brand name.",
  },
  'meta-description': {
    why: "The meta description is your ad copy in search results — it drives click-through rate.",
    fix: "Write a unique 120–160 character description per page with a clear benefit and call to action.",
  },
  h1: {
    why: "The H1 tells Google and visitors what the page is about. Multiple or missing H1s dilute that signal.",
    fix: "Use exactly one H1 per page containing the page's main topic/keyword.",
  },
  viewport: {
    why: "Most Nepali visitors browse on mobile. Without a viewport tag the site renders zoomed-out and unusable on phones.",
    fix: 'Add <meta name="viewport" content="width=device-width, initial-scale=1"> and use responsive design.',
  },
  canonical: {
    why: "Canonical tags prevent duplicate-content issues when the same page is reachable via multiple URLs.",
    fix: "Add a self-referencing canonical link to every page pointing to its preferred URL.",
  },
  og: {
    why: "Open Graph tags control how your pages look when shared on Facebook, Messenger and WhatsApp — a major traffic source in Nepal.",
    fix: "Add og:title, og:description and og:image (1200×630) tags to every page.",
  },
  schema: {
    why: "Structured data (JSON-LD) helps Google show rich results and helps AI assistants understand your business.",
    fix: "Add Organization/LocalBusiness schema with your name, address, phone and opening hours.",
  },
  robots: {
    why: "robots.txt guides search engines to the pages that matter and away from admin/duplicate areas.",
    fix: "Publish a robots.txt that allows public pages and references your sitemap.",
  },
  'ai-crawlers': {
    why: "ChatGPT, Claude and Perplexity increasingly answer buying questions directly. If their crawlers are blocked, your business is invisible in AI search.",
    fix: "Allow GPTBot, ClaudeBot, PerplexityBot and Google-Extended in robots.txt (check CDN/WAF settings too — they often block AI bots by default).",
  },
  sitemap: {
    why: "A sitemap helps Google discover and index every important page quickly, especially new content.",
    fix: "Generate sitemap.xml listing all public pages and submit it in Google Search Console.",
  },
  llms: {
    why: "llms.txt is an emerging standard that gives AI assistants a clean summary of your site and services.",
    fix: "Publish /llms.txt with your company summary, services and key page links in plain markdown.",
  },
  favicon: {
    why: "The favicon is your brand mark in browser tabs, bookmarks and Google results — missing favicons look unfinished.",
    fix: "Add a favicon (at least 48×48, ideally also 192×192 for Android) and reference it in the page head.",
  },
  'img-alt': {
    why: "Alt text lets Google understand your images (image search traffic) and makes the site accessible to screen readers.",
    fix: "Give every meaningful image descriptive alt text; use empty alt=\"\" only for purely decorative images.",
  },
};

const METRIC_GUIDE: Record<string, string> = {
  "Largest Contentful Paint":
    "How fast the main content appears. Google wants under 2.5s.",
  "Cumulative Layout Shift":
    "How much the page jumps around while loading. Under 0.1 is good.",
  "Total Blocking Time":
    "How long the page is frozen by heavy JavaScript. Under 200ms is good.",
  "First Contentful Paint":
    "When the first text/image appears. Under 1.8s is good.",
  "Speed Index": "How quickly the page visually fills in. Under 3.4s is good.",
};

const statusPill = (status: "pass" | "warn" | "fail") => {
  const map = {
    pass: ["PASS", "#16a34a", "#f0fdf4"],
    warn: ["WARNING", "#d97706", "#fffbeb"],
    fail: ["FAIL", RED, "#fef2f2"],
  } as const;
  const [label, color, bg] = map[status];
  return `<span style="display:inline-block;padding:2px 10px;border-radius:999px;background:${bg};color:${color};font-size:11px;font-weight:700;letter-spacing:0.04em">${label}</span>`;
};

/**
 * Opens a detailed, print-ready branded audit report in a new tab and
 * triggers the print dialog, where the visitor saves it as PDF.
 */
export function downloadAuditPdf(
  result: AuditResult,
  pageSpeed: PageSpeedResult | null
) {
  const date = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const passed = result.checks.filter((c) => c.status === "pass");
  const warnings = result.checks.filter((c) => c.status === "warn");
  const failed = result.checks.filter((c) => c.status === "fail");
  const issues = [...failed, ...warnings];

  const checkCards = result.checks
    .map((check) => {
      const guide = CHECK_GUIDE[check.key];
      return `
      <div style="border:1px solid #ececf1;border-left:4px solid ${check.status === "pass" ? "#16a34a" : check.status === "warn" ? "#d97706" : RED};border-radius:8px;padding:14px 16px;margin-bottom:10px;page-break-inside:avoid">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px">
          <div style="font-weight:700;color:${NAVY};font-size:15px">${esc(check.label)}</div>
          ${statusPill(check.status)}
        </div>
        <p style="margin:6px 0 0;font-size:13px;color:#3f3f46">${esc(check.detail)}</p>
        ${
          guide
            ? `<p style="margin:8px 0 0;font-size:12.5px;color:#71717a"><strong style="color:#52525b">Why it matters:</strong> ${esc(guide.why)}</p>
               ${
                 check.status !== "pass"
                   ? `<p style="margin:4px 0 0;font-size:12.5px;color:#71717a"><strong style="color:${BLUE}">How to fix:</strong> ${esc(guide.fix)}</p>`
                   : ""
               }`
            : ""
        }
      </div>`;
    })
    .join("");

  const prioritySection =
    issues.length > 0
      ? `
    <h2 style="font-size:19px;color:${NAVY};margin:30px 0 4px">Priority Fixes</h2>
    <p style="font-size:13px;color:#71717a;margin:0 0 12px">In order of impact — start from the top.</p>
    <ol style="margin:0;padding-left:20px;font-size:13.5px;color:#3f3f46;line-height:1.7">
      ${issues
        .map(
          (check) =>
            `<li><strong>${esc(check.label)}</strong> — ${esc(CHECK_GUIDE[check.key]?.fix ?? check.detail)}</li>`
        )
        .join("")}
    </ol>`
      : `
    <h2 style="font-size:19px;color:${NAVY};margin:30px 0 4px">Priority Fixes</h2>
    <p style="font-size:13.5px;color:#3f3f46;margin:0">No issues found in the instant checks — excellent work. A manual review can still uncover speed, content and competitor opportunities.</p>`;

  const psiSection = pageSpeed
    ? `
    <h2 style="font-size:19px;color:${NAVY};margin:30px 0 4px">Google PageSpeed Scores (Mobile)</h2>
    <p style="font-size:13px;color:#71717a;margin:0 0 14px">Official Google Lighthouse results — the same data Google uses for its mobile experience signals.</p>
    <table style="width:100%;border-collapse:separate;border-spacing:8px 0;text-align:center">
      <tr>
        ${(
          [
            ["Performance", pageSpeed.scores.performance],
            ["SEO", pageSpeed.scores.seo],
            ["Accessibility", pageSpeed.scores.accessibility],
            ["Best Practices", pageSpeed.scores.bestPractices],
          ] as [string, number | null][]
        )
          .map(
            ([label, score]) => `
          <td style="padding:16px 8px;border:1px solid #ececf1;border-radius:10px;width:25%">
            <div style="font-size:30px;font-weight:800;color:${score === null ? "#a1a1aa" : scoreColor(score)};line-height:1">${score ?? "—"}</div>
            <div style="font-size:12px;color:#71717a;margin-top:6px">${label}</div>
            <div style="font-size:11px;font-weight:700;color:${score === null ? "#a1a1aa" : scoreColor(score)}">${score === null ? "No data" : grade(score)}</div>
          </td>`
          )
          .join("")}
      </tr>
    </table>
    <table style="width:100%;border-collapse:collapse;margin-top:16px;font-size:13px">
      ${pageSpeed.metrics
        .map(
          (metric) => `
        <tr>
          <td style="padding:9px 12px;border-bottom:1px solid #f0f0f2">
            <div style="font-weight:600;color:#1f2937">${esc(metric.label)}</div>
            <div style="font-size:12px;color:#71717a">${esc(METRIC_GUIDE[metric.label] ?? "")}</div>
          </td>
          <td style="padding:9px 12px;border-bottom:1px solid #f0f0f2;text-align:right;font-weight:800;font-size:15px;color:${metric.score === null ? "#1f2937" : scoreColor(Math.round(metric.score * 100))}">${esc(metric.value)}</td>
        </tr>`
        )
        .join("")}
    </table>`
    : "";

  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<title>Website Audit Report — ${esc(result.url)}</title>
<style>
  @page { margin: 16mm; }
  body { font-family: Arial, Helvetica, sans-serif; color: #1f2937; margin: 0; }
  * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
</style>
</head>
<body>
  <div style="background:linear-gradient(135deg, ${NAVY}, ${BLUE});border-radius:12px;padding:26px 28px;color:#fff">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:16px">
      <div>
        <div style="font-size:13px;letter-spacing:0.18em;text-transform:uppercase;color:#bcd2f2;font-weight:700">Website Audit Report</div>
        <div style="font-size:26px;font-weight:800;margin-top:6px;word-break:break-all">${esc(result.url)}</div>
        <div style="font-size:13px;color:#dbe7f7;margin-top:6px">Prepared by Nepal Tech Innovations · ${date}</div>
      </div>
      <div style="text-align:center;background:rgba(255,255,255,0.1);border-radius:12px;padding:14px 20px;min-width:110px">
        <div style="font-size:46px;font-weight:800;line-height:1">${result.score}</div>
        <div style="font-size:11px;color:#dbe7f7">out of 100</div>
        <div style="font-size:12px;font-weight:700;margin-top:4px">${grade(result.score)}</div>
      </div>
    </div>
  </div>

  <h2 style="font-size:19px;color:${NAVY};margin:28px 0 10px">Executive Summary</h2>
  <p style="font-size:14px;line-height:1.65;color:#3f3f46;margin:0">
    We ran ${result.checks.length} instant checks on your homepage covering SEO basics, mobile setup,
    structured data and AI search visibility. Your site scored <strong>${result.score}/100 (${grade(result.score)})</strong>${
      issues.length === 0
        ? " with no issues found."
        : `, with <strong>${failed.length} failed</strong> and <strong>${warnings.length} warning</strong> ${issues.length === 1 ? "check" : "checks"} to address. The priority fixes below are ordered by impact.`
    }
    Your homepage responded in ${(result.responseMs / 1000).toFixed(1)} seconds.
  </p>
  <table style="width:100%;border-collapse:separate;border-spacing:8px 0;text-align:center;margin-top:16px">
    <tr>
      <td style="padding:14px;border:1px solid #ececf1;border-radius:10px;width:33%">
        <div style="font-size:26px;font-weight:800;color:#16a34a">${passed.length}</div>
        <div style="font-size:12px;color:#71717a">Checks Passed</div>
      </td>
      <td style="padding:14px;border:1px solid #ececf1;border-radius:10px;width:33%">
        <div style="font-size:26px;font-weight:800;color:#d97706">${warnings.length}</div>
        <div style="font-size:12px;color:#71717a">Warnings</div>
      </td>
      <td style="padding:14px;border:1px solid #ececf1;border-radius:10px;width:33%">
        <div style="font-size:26px;font-weight:800;color:${RED}">${failed.length}</div>
        <div style="font-size:12px;color:#71717a">Failed</div>
      </td>
    </tr>
  </table>

  ${prioritySection}

  <h2 style="font-size:19px;color:${NAVY};margin:30px 0 4px">Detailed Check Results</h2>
  <p style="font-size:13px;color:#71717a;margin:0 0 14px">Every instant check, what we found, and why it matters.</p>
  ${checkCards}

  ${psiSection}

  <div style="margin-top:34px;background:linear-gradient(135deg, ${NAVY}, ${BLUE});border-radius:12px;padding:24px 28px;color:#fff;page-break-inside:avoid">
    <div style="font-size:19px;font-weight:800">Want the full audit — free?</div>
    <p style="font-size:13.5px;line-height:1.6;margin:8px 0 0;color:#dbe7f7">
      This instant report covers your homepage basics. Our team will manually review every page,
      your competitors and keywords, and send a prioritized fix list with honest pricing.
      No obligation — the consultation is free.
    </p>
    <p style="font-size:13.5px;margin:14px 0 0;font-weight:700">
      nepaltechinnov.com &nbsp;·&nbsp; info@nepaltechinnov.com &nbsp;·&nbsp; 01-5922332 &nbsp;·&nbsp; Khumaltar, Lalitpur
    </p>
  </div>

  <p style="font-size:11px;color:#a1a1aa;text-align:center;margin-top:18px">
    Generated by the Nepal Tech Innovations free audit tool on ${date}. Instant checks analyse the homepage only;
    PageSpeed data is provided by Google Lighthouse (mobile).
  </p>

  <script>window.onload = function () { setTimeout(function () { window.print(); }, 300); };</script>
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html" });
  const blobUrl = URL.createObjectURL(blob);
  window.open(blobUrl, "_blank");
  setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
}
