"use client";
import React, { useState } from "react";
import { auditService } from "@/services/audit-service";
import { AuditResult } from "@/types/audit";
import { AlertTriangle, CheckCircle2, Loader, Search, XCircle } from "lucide-react";
import toast from "react-hot-toast";

const inputClass =
  "p-3 border outline-none bg-white rounded-md focus:border-blue-400 focus:ring-1 focus:ring-blue-200 w-full text-sm";

const ScoreRing = ({ score }: { score: number }) => {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const filled = (score / 100) * circumference;
  const color = score >= 80 ? "#16a34a" : score >= 55 ? "#d97706" : "#D71F2B";
  return (
    <div className="relative h-32 w-32 flex-none">
      <svg viewBox="0 0 120 120" className="h-32 w-32 -rotate-90">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="#e4e4e7" strokeWidth="10" />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${filled} ${circumference}`}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <p className="text-3xl font-extrabold text-gray-800">{score}</p>
          <p className="text-[11px] font-medium text-zinc-500">out of 100</p>
        </div>
      </div>
    </div>
  );
};

const StatusIcon = ({ status }: { status: "pass" | "warn" | "fail" }) => {
  if (status === "pass")
    return <CheckCircle2 className="h-5 w-5 flex-none text-green-600" />;
  if (status === "warn")
    return <AlertTriangle className="h-5 w-5 flex-none text-amber-500" />;
  return <XCircle className="h-5 w-5 flex-none text-primarymain" />;
};

const AuditTool = () => {
  const [url, setUrl] = useState("");
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<AuditResult | null>(null);
  const [lead, setLead] = useState({ name: "", email: "", phone: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleRun = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    setRunning(true);
    setResult(null);
    setSubmitted(false);
    try {
      const audit = await auditService.runAudit(url.trim());
      setResult(audit);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not audit that website"
      );
    } finally {
      setRunning(false);
    }
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!result) return;
    setSubmitting(true);
    try {
      await auditService.createAuditRequest({
        name: lead.name,
        email: lead.email,
        phone: lead.phone || undefined,
        websiteUrl: result.url,
        score: result.score,
        checks: result.checks,
      });
      setSubmitted(true);
      toast.success("Audit request received");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not submit your request"
      );
    } finally {
      setSubmitting(false);
    }
  };

  const issues = result?.checks.filter((c) => c.status !== "pass").length ?? 0;

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleRun}
        className="flex flex-col sm:flex-row gap-3 bg-white border border-primarymain/20 rounded-md p-4"
      >
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="yourwebsite.com"
          className={inputClass}
          required
        />
        <button
          type="submit"
          disabled={running}
          className="flex items-center justify-center gap-2 rounded-md bg-secondarymain px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primarymain disabled:opacity-60"
        >
          {running ? (
            <>
              <Loader className="h-4 w-4 animate-spin" /> Auditing...
            </>
          ) : (
            <>
              <Search className="h-4 w-4" /> Run Free Audit
            </>
          )}
        </button>
      </form>

      {running && (
        <p className="text-center text-sm text-zinc-500">
          Checking your homepage, robots.txt, sitemap and AI visibility — this
          takes a few seconds.
        </p>
      )}

      {result && (
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row items-center gap-6 bg-white border border-primarymain/20 rounded-md p-6">
            <ScoreRing score={result.score} />
            <div className="text-center sm:text-left space-y-2">
              <h2 className="text-xl font-bold text-gray-800 break-all">
                {result.url}
              </h2>
              <p className="text-sm text-zinc-500">
                {issues === 0
                  ? "Excellent — no issues found in the instant checks."
                  : `${issues} ${issues === 1 ? "issue" : "issues"} found that can hurt your Google and AI search visibility.`}
              </p>
              <p className="text-xs text-zinc-400">
                Homepage responded in {(result.responseMs / 1000).toFixed(1)}s
              </p>
            </div>
          </div>

          <div className="bg-white border border-primarymain/20 rounded-md divide-y divide-zinc-100">
            {result.checks.map((check) => (
              <div key={check.key} className="flex items-start gap-3 p-4">
                <StatusIcon status={check.status} />
                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    {check.label}
                  </p>
                  <p className="text-xs text-zinc-500">{check.detail}</p>
                </div>
              </div>
            ))}
          </div>

          {submitted ? (
            <div className="bg-white border border-green-200 rounded-md p-6 text-center space-y-2">
              <CheckCircle2 className="h-8 w-8 text-green-600 mx-auto" />
              <h3 className="text-lg font-bold text-gray-800">
                Request received
              </h3>
              <p className="text-sm text-zinc-500">
                Our team will review {result.url} in detail and send your full
                audit report within two business days.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleLeadSubmit}
              className="bg-white border border-primarymain/20 rounded-md p-6 space-y-4"
            >
              <div>
                <h3 className="text-lg font-bold text-gray-800">
                  Get the Full Audit Report — Free
                </h3>
                <p className="text-sm text-zinc-500">
                  The instant check covers the basics. Our team manually
                  reviews speed, content, competitors and fixes, then sends
                  you the full report.
                </p>
              </div>
              <div className="grid sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder="Your name"
                  value={lead.name}
                  onChange={(e) => setLead({ ...lead, name: e.target.value })}
                  className={inputClass}
                  required
                />
                <input
                  type="email"
                  placeholder="Email address"
                  value={lead.email}
                  onChange={(e) => setLead({ ...lead, email: e.target.value })}
                  className={inputClass}
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone (optional)"
                  value={lead.phone}
                  onChange={(e) => setLead({ ...lead, phone: e.target.value })}
                  className={inputClass}
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="flex items-center justify-center gap-2 rounded-md bg-primarymain px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-secondarymain disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader className="h-4 w-4 animate-spin" /> Sending...
                  </>
                ) : (
                  "Send My Free Full Report"
                )}
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
};

export default AuditTool;
