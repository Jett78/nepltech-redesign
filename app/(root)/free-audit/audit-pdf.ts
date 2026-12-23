import { AuditResult, PageSpeedResult } from "@/types/audit";

const esc = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const statusBadge = (status: "pass" | "warn" | "fail") =>
  status === "pass"
    ? '<span style="color:#16a34a;font-weight:700">PASS</span>'
    : status === "warn"
      ? '<span style="color:#d97706;font-weight:700">WARNING</span>'
      : '<span style="color:#D71F2B;font-weight:700">FAIL</span>';

const scoreColor = (score: number) =>
  score >= 80 ? "#16a34a" : score >= 55 ? "#d97706" : "#D71F2B";

/**
 * Opens a printable branded report in a new tab and triggers the print
 * dialog, where the visitor saves it as PDF. No PDF library needed.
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
  const issues = result.checks.filter((c) => c.status !== "pass").length;

  const checkRows = result.checks
    .map(
      (check) => `
      <tr>
        <td style="padding:10px 12px;border-bottom:1px solid #f0f0f2;width:90px">${statusBadge(check.status)}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #f0f0f2">
          <div style="font-weight:600;color:#1f2937">${esc(check.label)}</div>
          <div style="font-size:12px;color:#71717a">${esc(check.detail)}</div>
        </td>
      </tr>`
    )
    .join("");

  const psiSection = pageSpeed
    ? `
    <h2 style="font-size:18px;color:#0B2E5C;margin:28px 0 4px">Google PageSpeed Scores (Mobile)</h2>
    <p style="font-size:13px;color:#71717a;margin:0 0 14px">Official Google Lighthouse results.</p>
    <table style="width:100%;border-collapse:collapse;text-align:center">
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
          <td style="padding:12px;border:1px solid #f0f0f2">
            <div style="font-size:26px;font-weight:800;color:${score === null ? "#a1a1aa" : scoreColor(score)}">${score ?? "—"}</div>
            <div style="font-size:12px;color:#71717a">${label}</div>
          </td>`
          )
          .join("")}
      </tr>
    </table>
    <table style="width:100%;border-collapse:collapse;margin-top:14px;font-size:13px">
      ${pageSpeed.metrics
        .map(
          (metric) => `
        <tr>
          <td style="padding:8px 12px;border-bottom:1px solid #f0f0f2;color:#52525b">${esc(metric.label)}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #f0f0f2;text-align:right;font-weight:700;color:#1f2937">${esc(metric.value)}</td>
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
  @page { margin: 18mm; }
  body { font-family: Arial, Helvetica, sans-serif; color: #1f2937; margin: 0; }
</style>
</head>
<body>
  <div style="border-bottom:3px solid #164B9F;padding-bottom:14px;margin-bottom:22px">
    <div style="font-size:22px;font-weight:800;color:#0B2E5C">Nepal Tech <span style="color:#D71F2B">Innovations</span></div>
    <div style="font-size:13px;color:#71717a">Free Website Audit Report · ${date}</div>
  </div>

  <div style="display:flex;align-items:center;gap:24px;background:#fafafa;border:1px solid #f0f0f2;border-radius:10px;padding:20px">
    <div style="text-align:center;min-width:110px">
      <div style="font-size:52px;font-weight:800;color:${scoreColor(result.score)};line-height:1">${result.score}</div>
      <div style="font-size:12px;color:#71717a">out of 100</div>
    </div>
    <div>
      <div style="font-size:18px;font-weight:700;color:#0B2E5C;word-break:break-all">${esc(result.url)}</div>
      <p style="font-size:14px;color:#52525b;margin:6px 0">
        ${
          issues === 0
            ? "Excellent — no issues found in the instant checks."
            : `${issues} ${issues === 1 ? "issue" : "issues"} found that can hurt your Google and AI search visibility.`
        }
      </p>
      <p style="font-size:12px;color:#a1a1aa;margin:0">Homepage responded in ${(result.responseMs / 1000).toFixed(1)}s</p>
    </div>
  </div>

  <h2 style="font-size:18px;color:#0B2E5C;margin:28px 0 10px">Instant Checks</h2>
  <table style="width:100%;border-collapse:collapse;font-size:14px">${checkRows}</table>

  ${psiSection}

  <div style="margin-top:32px;background:#164B9F;border-radius:10px;padding:20px;color:#fff">
    <div style="font-size:17px;font-weight:700">Want the full audit?</div>
    <p style="font-size:13px;margin:6px 0 0;color:#dbe7f7">
      Our team reviews your site manually — every page, competitors, keywords and a
      prioritized fix list with honest pricing. The consultation is free.
    </p>
    <p style="font-size:13px;margin:10px 0 0;font-weight:700">nepaltechinnov.com · info@nepaltechinnov.com · 01-5922332</p>
  </div>

  <script>window.onload = function () { setTimeout(function () { window.print(); }, 300); };</script>
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html" });
  const blobUrl = URL.createObjectURL(blob);
  window.open(blobUrl, "_blank");
  setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
}
