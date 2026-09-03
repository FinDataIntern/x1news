"use client";

import { Check, Play, RotateCcw } from "lucide-react";
import { useDemo } from "@/app/components/demo-provider";
import { agents, runHistory } from "@/lib/demo-data";

export default function WorkflowsPage() {
  const { status, progress, runDemo, reset } = useDemo();
  return (
    <div className="page-shell">
      <section className="page-heading compact-heading">
        <div><p className="eyebrow">Deterministic orchestration</p><h1>Workflow runs</h1><p className="lede">Independent stages report their state to a shared quality gate before review.</p></div>
        <div className="button-row">
          <button className="icon-button" onClick={reset} title="Reset demo" aria-label="Reset demo"><RotateCcw size={18} /></button>
          <button className="primary-button" onClick={runDemo} disabled={status === "Running"}><Play size={17} />{status === "Running" ? "Running" : "Run demo"}</button>
        </div>
      </section>

      <section className="panel run-console">
        <div className="panel-heading"><div><p className="eyebrow">Run #105</p><h2>Morning Note · 07:00 ICT</h2></div><span className={`status ${status.toLowerCase()}`}>{status}</span></div>
        <div className="progress-track large"><span style={{ width: `${progress}%` }} /></div>
        <div className="agent-grid">
          {agents.map((agent, index) => {
            const threshold = (index + 1) * 22;
            const complete = progress >= threshold || status === "Complete";
            return <article key={agent.name} className={complete ? "agent complete" : "agent"}><span className="agent-icon">{complete ? <Check size={17} /> : index + 1}</span><div><strong>{agent.name}</strong><small>{agent.detail}</small></div><span>{complete ? "Complete" : status === "Running" ? "Queued" : "Ready"}</span></article>;
          })}
        </div>
      </section>

      <section className="panel table-panel">
        <div className="panel-heading"><div><p className="eyebrow">Audit trail</p><h2>Recent runs</h2></div></div>
        <div className="responsive-table"><table><thead><tr><th>Run</th><th>Started</th><th>Duration</th><th>Selected items</th><th>Status</th></tr></thead><tbody>{runHistory.map((run) => <tr key={run.id}><td>#{run.id}</td><td>{run.time} ICT</td><td>{run.duration}</td><td>{run.items}</td><td><span className="status complete">{run.status}</span></td></tr>)}</tbody></table></div>
      </section>
    </div>
  );
}
