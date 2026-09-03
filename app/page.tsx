"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock3, Database, ShieldCheck } from "lucide-react";
import { useDemo } from "@/app/components/demo-provider";
import { marketData } from "@/lib/demo-data";

export default function OverviewPage() {
  const { status, progress, news, approved, runDemo } = useDemo();
  const selected = news.filter((item) => item.selected).length;
  return (
    <div className="page-shell">
      <section className="page-heading overview-heading">
        <div>
          <p className="eyebrow">Research operations workspace</p>
          <h1>From fragmented market inputs to an analyst-ready brief.</h1>
          <p className="lede">A safe, interactive demonstration of the x1news Morning Note workflow. All figures and articles in this repository are synthetic.</p>
        </div>
        <button className="primary-button" onClick={runDemo} disabled={status === "Running"}>
          {status === "Running" ? "Running demo..." : "Run workflow demo"}
          <ArrowRight size={18} />
        </button>
      </section>

      <section className="metric-grid" aria-label="Market snapshot">
        {marketData.map((item) => (
          <article className="metric" key={item.label}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
            <small className={item.positive ? "up" : "down"}>{item.change}</small>
          </article>
        ))}
      </section>

      <section className="content-grid two-thirds">
        <article className="panel workflow-panel">
          <div className="panel-heading">
            <div><p className="eyebrow">Latest run</p><h2>Morning Note pipeline</h2></div>
            <span className={`status ${status.toLowerCase()}`}>{status}</span>
          </div>
          <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
          <div className="workflow-steps">
            <div><Database /><span><strong>Ingest</strong><small>Normalize source records</small></span></div>
            <div><ShieldCheck /><span><strong>Validate</strong><small>Freshness and attribution</small></span></div>
            <div><CheckCircle2 /><span><strong>Review</strong><small>{selected} items selected</small></span></div>
          </div>
          <Link className="text-link" href="/workflows">Inspect workflow <ArrowRight size={16} /></Link>
        </article>

        <article className="panel brief-panel">
          <p className="eyebrow">Editorial state</p>
          <h2>{approved ? "Ready for distribution" : "Awaiting analyst review"}</h2>
          <p>{approved ? "The selected items passed the demo approval gate." : "Review the selected stories and approve the brief before preparing output."}</p>
          <div className="brief-stat"><Clock3 /><span><strong>07:00 ICT</strong><small>Scheduled Morning Note</small></span></div>
          <Link className="secondary-button" href="/morning-note">Open review</Link>
        </article>
      </section>
    </div>
  );
}
