# Proposed extra case studies

Status of every entry: **PROPOSAL. Not built. Not on the site.** Muneeb asked for extra case studies that would help with Google and Meta. Each one below is a project to build, or to confirm if something like it already exists, before it can become a case study. None of this text renders on the site, and none of it may be presented as past experience until it is built.

Posting numbers refer to [job-postings.md](job-postings.md). Gaps refer to [positioning.md](positioning.md).

---

## P1. Eval pipeline with LLM-as-judge for the email responder

**Status: PROPOSAL.**

- Targets: Meta, Machine Learning Software Engineer, Agent Transformation Accelerator (#4, "rubric-based scoring, LLM-as-a-judge, golden dataset management"); Scale AI Frontier Agents Engineer (#11, "golden datasets, regression suites, and LLM-as-a-Judge"); Google FDE IV (#1, "evaluation pipelines").
- Build: a golden set of 150 to 300 anonymised product emails with expected labels, expected products and expected prices. Three scorers: exact match for classification and the respond decision, a deterministic price check against the catalog, and an LLM judge with a written rubric for tone and completeness. Calibrate the judge against 50 hand-graded drafts and report agreement. Run the suite in CI on every prompt or model change and fail the build on a regression.
- Proves: you can define "correct" for a non-deterministic system and stop a bad change before it ships. Closes gap 2.
- Interview story: why the price check is code and not a judge; how you measured judge agreement; one regression the suite caught.

## P2. Tracing and cost dashboard for agent runs

**Status: PROPOSAL.**

- Targets: Google Senior FDE, GenAI (#2, "granular tracing", "tokens/sec, cost-per-request"); Google FDE IV (#1, "tracing conversation identifications (IDs) across microservices"); Decagon (#13, root cause from execution traces).
- Build: OpenTelemetry spans for every session, tool call and model call in Anyway, one trace id per card carried from the board through the runner to the MCP server. Export to Cloud Trace or Grafana Tempo. A dashboard with tokens, cost and latency per card, per agent and per tool, and a view that jumps from a failed card to the failing span.
- Proves: you can debug an agent in production from traces, not guesses. Closes gap 3.
- Interview story: one slow or expensive card, what the trace showed, and the fix.

## P3. MCP server for a real business system, in Python

**Status: PROPOSAL.**

- Targets: Anthropic Applied AI Engineer (#9, "MCP servers for common business systems", Python or TypeScript); Google FDE IV (#1, MCP servers); Scale Applied AI (#12, "Build agent tools").
- Build: a Python MCP server over the product catalog with `search_products`, `get_product` and `get_price_history`, typed inputs, pagination, rate limits and an audit log of every call. Contract tests for each tool, and an eval that checks an agent picks the right tool for 50 sample requests.
- Proves: Python, tool design and tool selection quality. Closes gap 1.
- Interview story: how you chose tool boundaries and what the tool-selection eval showed.

## P4. Multi-agent workflow on Google's Agent Development Kit

**Status: PROPOSAL.**

- Targets: Google Senior FDE, GenAI (#2, "LangGraph, CrewAI, or Google's Agent Development Kit (ADK)"); Google FDE IV (#1, multi-agent systems, ReAct and self-reflection, Terraform).
- Build: the Voice Ops follow up flow, re-planned as an ADK system on Vertex AI: a planner that picks the use case, a caller agent, and a checker that verifies the call outcome (data captured, deadline committed) before it updates the order. Deploy with Terraform. Use synthetic patients only, no PHI.
- Proves: hands-on Google Cloud agent tooling, which Google postings name directly.
- Interview story: when the checker disagrees with the caller, who wins, and why.

## P5. Retrieval with retrieval evals

**Status: PROPOSAL.**

- Targets: Google Senior FDE (#2, "vector databases and retrieval-augmented generation"); Meta ATA (#4); Cohere FDE (#10, RAG and agentic applications).
- Build: a support assistant over public product documentation, with hybrid search (Postgres full text plus pgvector), a labelled set of question to passage pairs, recall@k and MRR reported for each retrieval change, and answer faithfulness scored by a judge.
- Proves: retrieval quality measured, not assumed. Closes gap 4.
- Interview story: one change that raised recall and one that looked good but lowered faithfulness.

## P6. Human feedback loop on drafts

**Status: PROPOSAL.**

- Targets: Meta ATA (#4, capture human "accept/reject/edit" judgments as signal); Meta ATA technical leadership (#5, "AI works autonomously under human supervision").
- Build: in the email responder's demo mode, record whether a reviewer accepts, edits or rejects each draft, store the diff, and feed rejected and edited cases into the P1 golden set. Report acceptance rate over time and use it as the gate for moving a category of emails to live mode.
- Proves: a measured path from "AI assists" to "AI acts under supervision".
- Interview story: the rule you used to decide when a category was safe for live mode.

## P7. Written discovery and scoping document

**Status: PROPOSAL.**

- Targets: OpenAI FDE (#7, "discovery, technical scoping, system design, build, and production rollout"); Google Senior FDE (#2, "leading technical discovery sessions"); the decomposition rounds described in section 3 of job-postings.md.
- Build: a two page scoping document for one real workflow (for example, Shuttle Health order follow ups): the users, the current steps, where time goes, which steps an agent should take, success criteria, risks, rollout plan and what you chose not to automate. Publish a redacted version.
- Proves: the discovery half of the forward deployed role, in writing.
- Interview story: practice material for the decomposition round.

## P8. Public benchmark on Kaggle

**Status: PROPOSAL.**

- Targets: Google DeepMind, Forward Deployed Engineer, Kaggle (#3, "building public benchmarks and evals", "technical writing").
- Build: a small public benchmark for one agent task you know well, such as "draft a reply with correct catalog prices", with a dataset, a scoring notebook and a short write-up comparing two or three models.
- Proves: you can design an eval others can run and explain it in writing.
- Interview story: what made the task hard to score and how you handled it.

---

## Suggested order

P1 and P3 first. Together they close the Python and eval gaps that most postings name, and they reuse the email responder. Then P2 for Google, P6 for Meta, and P7 as interview preparation.
