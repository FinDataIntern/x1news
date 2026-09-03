# x1news

x1news is a local-first research operations product that turns fragmented market inputs into reviewable Morning Note drafts. This repository is a safe, interactive portfolio edition of the product.

> **Portfolio boundary:** all displayed data is synthetic. The production crawlers, source adapters, databases, AI prompts, credentials, deployment configuration, and internal business rules are intentionally not included.

![x1news overview](public/screenshots/overview.png)

## Product flow

```mermaid
flowchart LR
    A[Source ingestion] --> B[Independent workflow stages]
    B --> C[Quality gate]
    C --> D[Analyst review]
    D --> E[Distribution output]
```

The demo focuses on four product surfaces:

- **Overview** — market snapshot and editorial readiness
- **Workflows** — agent progress, retries, and run history
- **Morning Note** — human selection and approval gate
- **Distribution** — safe output preview after approval

![Morning Note review](public/screenshots/review.png)

## Reliability model

The production design separates ingestion, enrichment, validation, review, and distribution. Each stage has explicit state and can fail without silently publishing incomplete output. Human approval remains mandatory before distribution.

```mermaid
flowchart TD
    O[Orchestrator] --> M[Market stage]
    O --> N[News stage]
    O --> C[Corporate stage]
    M --> Q[Quality gate]
    N --> Q
    C --> Q
    Q -->|pass| R[Analyst review]
    Q -->|retry or fallback| O
    R --> P[Approved output]
```

## Run locally

Requirements: Node.js 22+ and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. No environment variables, API keys, database, Python worker, or network data source is required.

## Quality checks

```bash
npm run typecheck
npm run build
```

## Technology

Next.js, React, TypeScript, and a deterministic in-browser demo state. The production system additionally uses SQLite, Python workers, scheduled workflows, source validation, optional LLM enrichment, and document export tooling.

## Author

**Phat Minh Vu**  
Equity Research | Financial Modeling | AI-Assisted Research Automation

## License

[MIT](LICENSE)
