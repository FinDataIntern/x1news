"use client";

import { Check, CircleCheck, FileCheck2 } from "lucide-react";
import { useDemo } from "@/app/components/demo-provider";

export default function MorningNotePage() {
  const { news, toggleNews, approved, approve } = useDemo();
  const selected = news.filter((item) => item.selected);
  return (
    <div className="page-shell wide-shell">
      <section className="page-heading compact-heading">
        <div><p className="eyebrow">Human-in-the-loop gate</p><h1>Morning Note review</h1><p className="lede">Select the evidence-backed items that should enter the final brief.</p></div>
        <button className="primary-button" onClick={approve} disabled={approved}><FileCheck2 size={18} />{approved ? "Approved" : `Approve ${selected.length} items`}</button>
      </section>

      {approved && <div className="success-banner"><CircleCheck size={20} /><span><strong>Review approved.</strong> The brief can now move to distribution.</span></div>}

      <section className="panel review-table-panel">
        <div className="review-header"><span>Use</span><span>Section</span><span>Story and source</span><span>Analyst-ready summary</span></div>
        {news.map((item) => (
          <article className={`review-row ${item.selected ? "selected" : ""}`} key={item.id}>
            <button className="check-button" onClick={() => toggleNews(item.id)} aria-label={`${item.selected ? "Exclude" : "Include"} ${item.title}`}>{item.selected && <Check size={16} />}</button>
            <span className={`section-tag ${item.section.toLowerCase()}`}>{item.section}</span>
            <div className="story-cell"><strong>{item.ticker ? `${item.ticker} · ` : ""}{item.title}</strong><small>{item.source}</small></div>
            <p>{item.summary}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
