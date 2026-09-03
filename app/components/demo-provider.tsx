"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { initialNews, type NewsItem, type WorkflowStatus } from "@/lib/demo-data";

type DemoState = {
  status: WorkflowStatus;
  progress: number;
  approved: boolean;
  prepared: boolean;
  news: NewsItem[];
  runDemo: () => void;
  toggleNews: (id: number) => void;
  approve: () => void;
  prepare: () => void;
  reset: () => void;
};

const DemoContext = createContext<DemoState | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<WorkflowStatus>("Ready");
  const [progress, setProgress] = useState(0);
  const [approved, setApproved] = useState(false);
  const [prepared, setPrepared] = useState(false);
  const [news, setNews] = useState(initialNews);

  function runDemo() {
    if (status === "Running") return;
    setStatus("Running");
    setProgress(12);
    setApproved(false);
    setPrepared(false);
    const steps = [34, 58, 81, 100];
    steps.forEach((value, index) => {
      window.setTimeout(() => {
        setProgress(value);
        if (value === 100) setStatus("Complete");
      }, 500 * (index + 1));
    });
  }

  function toggleNews(id: number) {
    setNews((items) => items.map((item) => item.id === id ? { ...item, selected: !item.selected } : item));
    setApproved(false);
    setPrepared(false);
  }

  const value = useMemo(() => ({
    status,
    progress,
    approved,
    prepared,
    news,
    runDemo,
    toggleNews,
    approve: () => setApproved(true),
    prepare: () => setPrepared(true),
    reset: () => {
      setStatus("Ready");
      setProgress(0);
      setApproved(false);
      setPrepared(false);
      setNews(initialNews);
    },
  }), [status, progress, approved, prepared, news]);

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const state = useContext(DemoContext);
  if (!state) throw new Error("useDemo must be used inside DemoProvider");
  return state;
}
