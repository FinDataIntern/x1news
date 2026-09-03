export type WorkflowStatus = "Ready" | "Running" | "Complete";
export type NewsSection = "Global" | "Vietnam" | "Corporate";

export type NewsItem = {
  id: number;
  section: NewsSection;
  source: string;
  title: string;
  summary: string;
  ticker?: string;
  selected: boolean;
};

export const marketData = [
  { label: "Dow Jones", value: "42,635.20", change: "+0.41%", positive: true },
  { label: "S&P 500", value: "6,112.44", change: "+0.28%", positive: true },
  { label: "Nasdaq", value: "19,842.10", change: "-0.17%", positive: false },
  { label: "Gold", value: "$2,914.60", change: "+0.62%", positive: true },
  { label: "Brent", value: "$74.18", change: "-0.35%", positive: false },
];

export const initialNews: NewsItem[] = [
  {
    id: 1,
    section: "Global",
    source: "Public macro feed",
    title: "Markets assess the next path for policy rates",
    summary: "Global equities were mixed as investors weighed easing inflation against resilient activity data. Bond yields remained the main driver of sector performance.",
    selected: true,
  },
  {
    id: 2,
    section: "Global",
    source: "Commodity market feed",
    title: "Gold advances while crude trades in a narrow range",
    summary: "Gold gained on softer real yields, while oil remained range-bound as supply discipline offset uncertainty around near-term demand.",
    selected: true,
  },
  {
    id: 3,
    section: "Vietnam",
    source: "Public economic release",
    title: "Manufacturing indicators point to steady expansion",
    summary: "New orders and output improved, supporting a constructive near-term outlook for export-oriented manufacturers and industrial activity.",
    selected: true,
  },
  {
    id: 4,
    section: "Vietnam",
    source: "Public market bulletin",
    title: "Liquidity improves as large-cap participation broadens",
    summary: "Trading value increased alongside broader participation in financials and consumer names, while foreign flows remained selective.",
    selected: false,
  },
  {
    id: 5,
    section: "Corporate",
    source: "Exchange disclosure",
    ticker: "ABC",
    title: "ABC approves capacity expansion plan",
    summary: "ABC approved a phased capacity expansion funded by operating cash flow, with commissioning expected during the next financial year.",
    selected: true,
  },
  {
    id: 6,
    section: "Corporate",
    source: "Company announcement",
    ticker: "XYZ",
    title: "XYZ sets cash dividend record date",
    summary: "XYZ set the record date for its annual cash dividend, maintaining a payout level consistent with the previous year.",
    selected: true,
  },
];

export const runHistory = [
  { id: 104, time: "07:00", duration: "4m 18s", items: 28, status: "Complete" },
  { id: 103, time: "07:00", duration: "4m 42s", items: 31, status: "Complete" },
  { id: 102, time: "07:01", duration: "5m 03s", items: 29, status: "Complete" },
];

export const agents = [
  { name: "Market", detail: "Prices and cross-asset context" },
  { name: "News", detail: "Global and Vietnam selection" },
  { name: "Corporate", detail: "Ticker events and deduplication" },
  { name: "Quality", detail: "Freshness, language and attribution" },
];
