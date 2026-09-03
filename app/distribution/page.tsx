"use client";

import Link from "next/link";
import { CheckCircle2, Copy, FileText, LockKeyhole, Send } from "lucide-react";
import { useDemo } from "@/app/components/demo-provider";

export default function DistributionPage() {
  const { approved, prepared, prepare, news } = useDemo();
  const selected = news.filter((item) => item.selected);
  return (
    <div className="page-shell">
      <section className="page-heading compact-heading">
        <div><p className="eyebrow">Final output gate</p><h1>Distribution</h1><p className="lede">Preview channel-ready output after the analyst approval checkpoint.</p></div>
        <button className="primary-button" onClick={prepare} disabled={!approved || prepared}><Send size={18} />{prepared ? "Output prepared" : "Prepare output"}</button>
      </section>

      {!approved && <div className="notice-banner"><LockKeyhole size={20} /><span><strong>Approval required.</strong> Complete Morning Note review before preparing output. <Link href="/morning-note">Open review</Link></span></div>}
      {prepared && <div className="success-banner"><CheckCircle2 size={20} /><span><strong>Demo output prepared.</strong> No file was written and nothing was sent externally.</span></div>}

      <section className="distribution-grid">
        <article className="panel output-card"><div className="output-icon"><Copy /></div><p className="eyebrow">Teams-ready text</p><h2>Structured copy</h2><p>Consistent headings, concise bullets and English-language validation.</p><button className="secondary-button" disabled={!prepared}>Copy preview</button></article>
        <article className="panel output-card"><div className="output-icon"><FileText /></div><p className="eyebrow">Document package</p><h2>DOCX / PDF</h2><p>Reviewable exports with source date, section order and approval state.</p><button className="secondary-button" disabled={!prepared}>Download preview</button></article>
        <article className="panel preview-card">
          <div className="document-top"><span>x1news</span><small>DEMO · NOT FOR DISTRIBUTION</small></div>
          <h2>Morning Note</h2><p className="document-date">Synthetic portfolio dataset</p>
          {["Global", "Vietnam", "Corporate"].map((section) => <div className="document-section" key={section}><h3>{section}</h3>{selected.filter((item) => item.section === section).map((item) => <p key={item.id}><strong>{item.ticker ? `${item.ticker} - ` : ""}{item.title}.</strong> {item.summary}</p>)}</div>)}
        </article>
      </section>
    </div>
  );
}
