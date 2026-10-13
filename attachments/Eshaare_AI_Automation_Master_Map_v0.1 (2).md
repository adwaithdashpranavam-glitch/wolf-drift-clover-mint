# Eshaare AI Automation — Master Map and Nested Wireframe

Version 0.1 · 29 September 2026 · Working architecture for Adwaith Das H / Eshaare Tours UAE

## 0. Evidence boundary and legend

This is the first consolidated map of the **available** project conversation excerpts, five Eshaare design files, and ten screenshots supplied in this thread. It is **not** a claim that every ChatGPT message since the account's first use has been inspected. No complete raw conversation export was available. Items are tagged:

- **[D] Documented decision or requirement** in an Eshaare source, subject to rechecking before implementation.
- **[H] Historical mention** in available conversation context; current configuration unverified.
- **[P] Proposed design** to make the system coherent; requires engineering and business review.
- **[X] External reference** supplied by the user or seen in a screenshot; inclusion does not mean it is installed, safe, or production ready.
- **[?] Open decision or missing evidence.**

A source register is at the end. Secrets, passport data, client documents, account credentials, and API keys must not be copied into this map.

## 1. Box within box: the master wireframe

```mermaid
flowchart TB
  OS["ESHAARE OS · AI Automation and Travel Operations"]
  OS --> Experience["01 Experience and interfaces"]
  OS --> Operations["02 Business operations"]
  OS --> Intelligence["03 AI and automation"]
  OS --> Platform["04 Data and platform"]
  OS --> Governance["05 Security and control"]

  Experience --> Public["Public website · country pages · packages · contact"]
  Experience --> Client["Client portal · profile · applications · documents"]
  Experience --> Staff["Staff CRM · admin · operations · approvals"]
  Experience --> Partners["Future B2B partner portal"]

  Operations --> Sales["Leads · scoring · SLA · quotations"]
  Operations --> Visa["Visa cases · checklists · consultant review"]
  Operations --> Travel["Flights · hotels · holidays · transfers · suppliers"]
  Operations --> Commerce["Products · payments · invoices · reconciliation"]
  Operations --> Growth["SEO · content · ads · social · analytics"]

  Intelligence --> Flows["Event and workflow engine"]
  Intelligence --> Agents["Bounded AI agents and assistants"]
  Intelligence --> Knowledge["Versioned country and business knowledge"]
  Intelligence --> Tools["MCP adapters · API connectors · webhooks"]

  Platform --> App["Application API and job workers"]
  Platform --> DB["Transactional relational database"]
  Platform --> Objects["Private document and media storage"]
  Platform --> Infra["Domains · own server/cloud · backups · monitoring"]

  Governance --> Identity["Identity · RBAC · tenant boundaries"]
  Governance --> Consent["Consent · retention · privacy"]
  Governance --> Audit["Audit · evaluations · alerts"]
  Governance --> Human["Human approvals before material actions"]
```

Each visible box is a navigation domain. Its children are feature boxes; feature boxes hold records, events, interfaces, ownership, and source links. A feature may appear in multiple views, but it has **one canonical record ID**.

### 1.1 Screen wireframe for the knowledge/control center [P]

```text
┌ ESHAARE OS ──────────────────────────────────────────────────────────────┐
│ Search all   | Workspace   | Environment   | Alerts   | Profile         │
├───────────────┬──────────────────────────────────────────────────────────┤
│ Overview      │ Selected domain: DATABASE                                │
│ Knowledge Map │ ┌ Relational DB ──────────────────────────────────────┐  │
│ Sources       │ │ Why: authoritative clients, leads, cases, payments  │  │
│ Workflows     │ │ Records | schema | owner | integrations | status     │  │
│ Agents        │ │ ┌ Leads ┐ ┌ Clients ┐ ┌ Applications ┐ ┌ Audit ┐    │  │
│ MCP / APIs    │ │ └───────┘ └─────────┘ └──────────────┘ └───────┘    │  │
│ CRM / Visa    │ │ Sources / links / chat references / decisions         │  │
│ Marketing     │ │ Risks / open questions / last verified date          │  │
│ Infrastructure│ └───────────────────────────────────────────────────────┘  │
│ Approvals     │ Related: Storage ↔ Auth ↔ CRM ↔ Analytics              │
│ Audit / Logs  │ Timeline: proposed → decided → built → tested → live  │
└───────────────┴──────────────────────────────────────────────────────────┘
```

A box opens a second nested view. Search filters by domain, keyword, URL, tool, agent, workflow, source, owner, status and date. The right pane of every item shows **what it does, why Eshaare needs it, input/output, connected items, evidence, implementation status, cost/hosting decision, and outstanding questions**.

## 2. Canonical taxonomy: what goes in each box

| Box | Nested boxes | Purpose and boundary |
|---|---|---|
| 01 Coding | Frontend; backend/API; mobile/PWA; Git; testing; CI/CD; developer tools | Code creates interfaces and business rules; repository URLs are references until a production source is confirmed. [D/H] |
| 02 Database | Transactional PostgreSQL; legacy Firebase/Firestore; schema; migrations; backups; reporting | One authoritative data model is required. Supabase/PostgreSQL is a project direction; Firebase is mentioned in earlier CRM designs. The final migration and system of record are **open**. [D/H/?] |
| 03 Storage | Client documents; public assets; versions; encryption; retention; restore | Store files outside relational rows; store metadata and access policy in the database. Private visa documents and public media need separate policies. [P] |
| 04 Identity | Clients; staff; roles; sessions; MFA; row access | Enforce authorization in server/database, not merely by hiding controls. Marketing staff must not access restricted CRM, analytics, settings, or payments. [D] |
| 05 CRM & sales | Meta/website/WhatsApp leads; dedupe; scoring; assignment; follow-up; quotations | One lead ID across source systems; track first human reply, ownership and conversion. [D] |
| 06 Visa operations | Country products; dynamic checklists; Schengen wizard; document review; appointment preference; submission; outcome | Deterministic rules and consultant review; no autonomous visa decision, approval guarantee, or external submission. [D] |
| 07 Travel operations | Packages; flights; hotels; transfers; insurance; B2B; suppliers; booking files | Supplier inventory/rates and reservations are later modules; full hotel housekeeping is outside agency MVP. [D] |
| 08 Payments & finance | Catalogue; payment links/checkout; invoices; receipts; refunds; supplier liability; reconciliation | Payment provider state is separate from application state. Never mark payment successful from a browser click alone. [D/P] |
| 09 Marketing | SEO; country pages; blog; social; ads; campaigns; attribution; analytics; reputation | Source-backed UAE resident content; qualified leads and applications are the business measures. [D] |
| 10 AI & agents | Router; document assistant; knowledge assistant; lead qualifier; content assistant; evaluation | Each agent has named data access, tool permissions, budget, audit, and approval rules. Start with narrow assistants. [P] |
| 11 Automation | Triggers; conditions; queues; schedules; webhooks; MCP/API actions; retries; approval; logs | One execution ledger supports idempotency, replay and failure review. n8n/Zapier/Make are prior references, not all mandatory. [D/P] |
| 12 Infrastructure | Domains; DNS; reverse proxy; compute; network; observability; backup/restore; disaster recovery | Self-hosting is a target operating model; physical hosting, uplink, power, backup location and support remain choices. [H/P/?] |
| 13 Knowledge & sources | Chat import; files; URLs; country sources; entity linking; provenance; corrections | Preserve original evidence and distinguish user request, assistant proposal, deployed fact, and superseded statement. [P] |
| 14 Governance | Consent; privacy; RBAC; secrets; audit; release gate; incident response | Human approval before visa submission, booking confirmation and client-facing compliance conclusions; local-first verification before production changes. [D] |

### 2.1 Database box opened [P]

```mermaid
flowchart TB
  Data["DATABASE · source of truth"] --> Core["Core identity and CRM"]
  Data --> Cases["Cases and operations"]
  Data --> Control["Execution and governance"]
  Data --> Insight["Analytics projections"]
  Core --> Users["users · roles · organizations"]
  Core --> Leads["leads · activities · assignments"]
  Core --> Clients["clients · travelers · consents"]
  Cases --> Apps["visa_cases · stages · questionnaires"]
  Cases --> Docs["document_metadata · requirements · reviews"]
  Cases --> Orders["quotes · orders · payments · bookings"]
  Control --> Events["events · workflow_runs · approvals"]
  Control --> Audit["audit_logs · source_records · integrations"]
  Insight --> Metrics["daily metrics · attribution · SLA"]
```

**Canonical links:** lead → client → case/order; case → questionnaire, document requirement/review, appointment preference, payment and outcome; every material transition → audit event. Use stable UUIDs, timestamps, source IDs, ownership, and state transitions. Do not put raw passport images into logs or agent prompts by default. Separate sandbox/test from production data.

**Historical alternatives:** Firebase Auth/Firestore/Storage/Functions/Hosting appears in earlier CRM work [H]. Supabase Auth/PostgreSQL appears in the later production direction [H]. A database cutover must specify current tables, data export, identity migration, row policies, rollback, and the exact date the new system becomes authoritative [?].

### 2.2 Marketing box opened [D/P]

```mermaid
flowchart TB
  M["MARKETING"] --> Reach["Discovery"]
  M --> Capture["Conversion"]
  M --> Learn["Measurement"]
  Reach --> SEO["Country pages · SEO · AI discovery"]
  Reach --> Paid["Google Ads · Meta · social"]
  Reach --> Content["Blog · updates · creative · reviews"]
  Capture --> Forms["Forms · WhatsApp · calls"]
  Capture --> Qualify["Score · dedupe · assign · SLA"]
  Learn --> Events["GA4/GTM · CRM outcome events"]
  Learn --> Reports["CPQL · applications · conversion"]
```

**AI roles:** source research assistant drafts an evidence list; content assistant drafts copy; compliance reviewer flags unsupported visa promises; creative assistant prepares concept briefs; lead qualifier suggests a score; reporting assistant explains changes. A person approves published visa guidance, campaign activation, and client communication. The prior growth playbook prioritizes source-backed country pages, high-intent UAE resident keywords, authentic business proof, clean GA4 key events, and lead quality. [D]

**Measurement rule:** `generate_lead` on successful form submit; `application_start` on actual formal start; `payment_success` only on confirmed provider event. Page view, scroll and web-vitals are diagnostic, not conversions. [D]

### 2.3 Agent/automation box opened [D/P]

`business event → validated payload → workflow version → scoped context → rule/AI suggestion → permitted tool → human approval where needed → action → audit → metric`.

| Agent / workflow | Input | Allowed output | Required guard |
|---|---|---|---|
| Lead qualifier | Form/Meta/WhatsApp consented fields | Suggested score and assignment | Dedupe, source trace, human handling of ambiguous cases |
| Visa document assistant | Uploaded document + country checklist | Extraction, missing-item flag, confidence | Consultant review; no final eligibility or submission |
| Country knowledge assistant | Versioned official-source records | Draft answer with links and checked date | Source freshness and reviewer approval before publication |
| Travel planning assistant | Client brief + approved supplier data | Draft itinerary and quote | Human confirmation before booking or price commitment |
| Marketing assistant | Approved claims + campaign brief | Draft SEO/social/ad assets | Editorial and policy review |
| Operations monitor | CRM events + timestamps | HOT lead/SLA/application alerts | Missing data is flagged, not invented |

MCP is a connector protocol/tool surface, not a database or automatic permission grant. Every connector needs credential ownership, exact scopes, allowlisted operations, timeouts, retry rules, logs and a kill switch. [P]

## 3. Own server, own cloud, own storage: deployment frame [P]

```mermaid
flowchart TB
  Domain["eshaareuae.com and Eshaare tools domains"] --> Edge["DNS · TLS · reverse proxy · WAF"]
  Edge --> Web["Website · portal · staff app"]
  Web --> API["Application API · authentication · job queue"]
  API --> SQL["PostgreSQL · private network"]
  API --> Store["Private object storage"]
  API --> Engine["Workflow workers · AI gateway"]
  SQL --> Backup["Encrypted versioned backup and restore test"]
  Store --> Backup
  Engine --> Logs["Central logs · metrics · alerting"]
```

**Three independent ownership questions:** who owns domain/DNS; who owns hardware or rented compute; who controls encryption keys, data copies, backups, and operator access. A home/office server still needs electricity, reliable connectivity, patching, off-site backups, and recovery drills. “Our own cloud” should be measured by administrative control and recoverability rather than a branding label.

**Launch sequence:** (1) inventory current sites/data and export; (2) threat model and access design; (3) local reference stack; (4) staging with synthetic data; (5) restore test and monitored pilot; (6) owner-reviewed production cutover. No production data migration, DNS switch or workflow activation is implied by this map.

**Candidate self-host components, pending fit tests:** Linux host/hypervisor, containers, reverse proxy, PostgreSQL, S3-compatible object storage, background queue, workflow engine, observability stack, encrypted backups. Product/vendor choices and capacity sizing remain open [?].

## 4. Links and tools register (first pass)

These links are recorded from visible project history; they are **not** live audits. Broken/concatenated links are kept as unresolved text in a separate review queue and never silently repaired.

| Box | Reference | Why it was mentioned | Status |
|---|---|---|---|
| Brand/domain | https://eshaareuae.com | Public Eshaare domain | [H] Current routing/production host unverified |
| Design | https://album-truce-62928694.figma.site | Eshaare UI prototype | [H] Mock data and backend connection reported unresolved |
| Design | https://www.figma.com/board/nc4HiQnV91KdYhK6agsxOQ | Visa architecture board | [H] Current board not inspected in this pass |
| Repository | EASHAAREUAE; ESHAAREUAE; 3.0.0.14; Project-eshaare-2026; update-redirects-in-realtime; bot-detection-project; eshabot | Historical GitHub names | [H] Ownership/current production source unverified |
| Commerce | eshaaretours.myshopify.com | Store/catalogue/checkout | [H] Prior audit found samples; current state unverified |
| Infrastructure | https://github.com/nuver-labs/vps-audit | Server audit research | [X] Evaluate before use |
| Learning / AI | https://github.com/Shubhamsaboo/awesome-llm-apps ; https://github.com/karpathy/LLM101n ; https://github.com/rustformers/llm | AI app examples, curriculum, Rust LLM | [X] Reference only |
| Development | https://github.com/sindresorhus/awesome-nodejs ; https://github.com/flutter/flutter | Node and Flutter references | [X] Reference only |
| Messaging | https://github.com/yagop/node-telegram-bot-api | Telegram integration research | [X] No adoption decision |
| Browser/assistant | `browser-use/jev-ultrafast` and `jev-chat/jev-chat-jarvis` as pasted, concatenated | Potential browser/agent research | [?] Exact URLs need verification |
| Analytics | https://github.com/microsoft/clarity-mcp-server ; https://github.com/MarcoPerson/react-clarity ; https://github.com/abr4xas/clarity-laravel | Clarity integrations across stacks | [X] No deployment confirmation |
| Local AI | https://github.com/Osmantic/ODS | Ollama/Open WebUI/n8n/ComfyUI bundle research | [X] No deployment confirmation |
| API/design | https://github.com/perplexityai/modelcontextprotocol ; https://github.com/obra/superpowers | MCP/plugin and development workflow research | [X] No adoption decision |
| Learning | html.com; web.dev/learn/css; javascript.info; react.dev/learn; nextjs.org/learn; python.org; git-scm.com/book; typescriptlang.org/docs; docker.com/get-started | Screenshot learning list | [X] Visual transcription; URLs require exact verification |
| Other | `system_prompts_leaks` repository/commit pasted in prior discussion | Prompt repository research | [X] Keep outside operational prompt/secret store |

**Tool classes mentioned in project history:** Next.js/React/Tailwind, Node/Express, Firebase, Supabase/PostgreSQL, Redis, Cloudflare, Vercel, Figma, GitHub, n8n, Zapier, Make, HubSpot, Google Sheets/Drive/Ads/GA4/GTM, Meta, WhatsApp API, Shopify, Tap, Hotelbeds, Amadeus, Clay, Apify, PhantomBuster, Apollo, OpenAI/Claude/Gemini, RAG/vector stores, Docker. Mention is not evidence of installation. Avoid implementing all at once.

## 5. Source graph schema for the full-history import [P]

A future raw ChatGPT export, if supplied, can be processed without changing the map. Each record should contain:

`source_id, source_type, conversation_id, turn_id, timestamp, original_text_hash, title, author, url, extracted_entities, domain_tags, intent, decision_status, implementation_status, confidence, supersedes_id, sensitivity, last_verified_at`.

For links add `raw_url, normalized_url, first_seen, last_seen, context, category, domain, validation_status`. Keep the **raw** pasted text, canonical normalized value, and validation result separately. For claims add `claim, claimant, evidence_location, date, verification_status, supersedes_id`. A review queue should resolve contradictions such as Firebase versus Supabase, location/office revisions, website hosts, repeated fee versions and public appointment versus premium portal appointment.

**Import pipeline:** export/collect → hash and deduplicate → redact secrets → parse conversations/attachments → extract links/entities/decisions → classify into boxes → link repeated mentions → detect superseded decisions → human review → publish versioned graph. Never treat an assistant's earlier suggestion as a deployed fact. Every clickable item should open its original source span.

## 6. Decision log and first build backlog

| Priority | Concrete result | Acceptance gate |
|---|---|---|
| P0 | Obtain full ChatGPT conversation export plus relevant GitHub/Figma/Supabase/CRM inventories | Count conversations, date coverage, attachments and inaccessible items; retain original copy |
| P0 | Establish production source of truth and data migration plan | Repository, environment, database, owner, schema, rollback and last backup confirmed |
| P0 | Implement source catalog and knowledge-map UI | Search, nested boxes, provenance, status, supersession, broken-link queue |
| P0 | Build auth/RBAC, leads/clients/cases, private document metadata, audit | Server/database permissions and test users verified with synthetic data |
| P1 | Schengen wizard and deterministic country requirements | Consultant-approved checklist and case transition tests |
| P1 | Event/workflow runner with approvals and alerts | Idempotency, retry, failure log, human gate, dry run |
| P1 | Marketing attribution and CRM SLA metrics | Duplicate GA4 tags corrected; qualified conversions reconcile to CRM |
| P2 | Travel supplier/booking modules and agent tools | Supplier contract/API and human booking approval defined |
| P2 | Self-hosted production migration | Security review, restore drill, monitoring, cutover and owner approval |

**Existing documented constraints:** no public Appointment page; premium appointment access is in the client portal; profile creation has required questions and an incomplete badge. Independent visa assistance wording; embassy/immigration determines outcomes. Local-first verification and owner approval apply before external deployment or workflow activation. [D]

## 7. Source register

- S1: *Eshaare MCP + AI Automation — Condensed Figma AI Prompt.md*, 25 Sep 2026, Library record `libfile_a939a999abec819197e33a6c64b2e6ba`.
- S2: *Eshaare Tours Travel Operations Platform SRS v1.0*, 12 Sep 2026, `libfile_1738fbc38f688191ba3d9612fd5ee72e`.
- S3: *Eshaare Tours Intelligent Visa Document Platform Technical Requirements*, 14 Sep 2026, `libfile_45c92a8e5c588191a4f3a29b98d18b43`.
- S4: *Eshaare Website CRM System Design*, Library record `libfile_48314133b458819183c1f64538064dff`.
- S5: *Eshaare Tours Digital Growth & AI Strategy Playbook 2026–2027*, 4 Sep 2026, `libfile_f855fc7341d88191a8c93681af48eb57`.
- S6: User-supplied ten screenshots in the current thread: URL anatomy, AI application architecture, development skills, Claude Code concepts, LLM training/inference, VS Code shortcuts, free learning links, agent patterns, warehouse layouts, AI ecosystem. Screenshots are conceptual references; social graphics are not proof of software capability.
- S7: Available project conversation excerpts and personal context search, including Eshaare OS, repositories, Shopify, Supabase/Firebase, Clay, hosting, MCP and marketing. Retrieval is partial.

## 8. What remains unverified

The first ChatGPT conversation date and complete turn count; full URL inventory; current Figma frames; actual repository branch and deployed app; live database schema; active integrations and API scopes; Cloudflare/DNS routing; storage provider; self-hosting hardware and network; exact agent permissions; current pricing; data retention obligations; current marketing configuration. Each must be checked against a primary source before marked **built** or **live**.

## 9. Vercel AI Gateway model catalogue (added 29 September 2026) [X]

**Source:** https://vercel.com/ai-gateway/models.md?modality=tools (retrieved 29 September 2026). This is a changing vendor catalogue, not evidence that Eshaare has an account, API key, budget or deployment.

**Observed response:** The Markdown endpoint stated 371 models and included 239 chat, 26 embedding, 34 image, and 35 video rows, plus other types. Of the 371 rows, 223 carried the `tool-use` tag. Thus the supplied `modality=tools` URL did **not** return a tool-only list in this retrieval. These are snapshot counts, not a durable inventory or endorsement. The human-facing catalogue is https://vercel.com/ai-gateway/models and the API model list is documented at https://ai-gateway.vercel.sh/v1/models.

**Map placement:** 10 AI & agents → model router / provider catalogue; 11 Automation → tool-call orchestration; 12 Infrastructure → AI Gateway, credentials, cost and observability. A model's `tool-use` tag says it can request a function call; application code still validates arguments, executes a permitted tool, records results and applies approval gates. MCP connectors are separate from the model catalogue.

**Candidate evaluation fields:** model ID; provider; context; input/output price per million tokens; tool-use, structured-output, reasoning, vision/file-input tags; provider routing; latency; data policy; tested tasks; error rate; fallback; spend cap; last verified date. Do not infer that every provider route has identical capability or cost from the summary table. For Eshaare, test lead qualification, document extraction and country-knowledge drafting against a fixed dataset before selecting a production model. Keep visa conclusions and outbound actions behind consultant approval.

**Example catalogue rows at retrieval:** `openai/gpt-6-luna` ($0.10 input / $0.50 output per 1M tokens), `google/gemini-3.8-flash` ($0.75 / $3.75), and `deepseek/deepseek-v4.1-flash` ($0.04 / $0.31) each displayed `tool-use`. These prices can change and are not a quality ranking. Check the live model detail and pricing before purchase or deployment.


## 10. Marketing screenshots intake — 29 September 2026 [X]

**Scope:** Ten screenshots supplied in this turn: a Meta Ads terms diagram; a 2026 SEO checklist; seven visible slides from a “99 ChatGPT Prompts for Sales & Marketing” carousel (items 23–99); and a “Modern SEO Cluster” diagram. The carousel's items 1–22 and its missing slide(s) were not supplied. These screenshots are third-party teaching graphics, not evidence of Eshaare configuration or official platform requirements.

### 10.1 Meta Ads vocabulary → Eshaare campaign box

| Screenshot group | Terms visible | Eshaare record or action |
|---|---|---|
| Structure | Campaign, ad set, ad, objective, funnel | Link campaign/ad set/ad IDs to Meta lead form and CRM source fields. |
| Delivery and cost | Impressions, reach, CTR, CPC, CPM, CPA, cost per result, conversion rate, ROAS, value | Keep each metric's denominator, attribution setting, currency and date range; reconcile CRM qualified lead and application outcomes. |
| Audience | Custom and lookalike audiences, interests, demographics, behavior | Record source, consent, eligibility, exclusions and test period. |
| Tracking | Pixel, Conversions API, event tracking, standard and custom events | Define event names, deduplication ID, consent, and server/browser ownership; validate lead-to-CRM mapping. |
| Optimization | Optimization event, learning, delivery, frequency, “relevance score” | Observe delivery diagnostics and match optimization to a meaningful outcome. “Relevance score” is terminology to verify against the current interface. |
| Placement and budget | Automatic/manual placements; Facebook/Instagram feeds; Audience Network; daily/lifetime budget, bid strategy, cost cap, “CBO” | Track actual placements and spend caps; verify current naming and controls before operational instructions. |
| Creative and strategy | Hook, headline, primary text, CTA, creative testing, retargeting, scaling, A/B testing, attribution window, cold/warm | Version creatives, approved claims and landing pages; compare quality, follow-up SLA and applications by cohort. |

**First Eshaare experiment [P]:** one UAE-resident visa-assistance offer with approved country-specific copy; capture lead form ID, campaign/ad/ad set, consent, destination and travel timeframe; dedupe by Meta lead ID; route to owner; measure qualified leads, first reply, applications started and cost per qualified lead. Visa approval must never be promised by the ad.

### 10.2 SEO checklist and “modern SEO” terms → discovery box

The 2026 playbook screenshot groups technical, on-page, local, content, off-page and advanced SEO. Its practical audit items include HTTPS, mobile usability, crawl/index status, canonical and sitemap consistency, clear titles/H1s, useful internal links, descriptive image alternatives, business profile accuracy, reviews, original destination content and periodic refreshes. For Eshaare, start with **country pages for UAE residents**, passport-specific eligibility caveats, official-source links, checked dates, service scope and clear contact paths. Check measured site performance, Search Console coverage and lead quality before changing pages.

The “modern SEO cluster” graphic uses **SEO, AEO, GEO, AIO and SXO** to group search visibility, answer formats, AI mentions and user experience. Treat these as overlapping planning labels, not five independently required products or guaranteed ranking methods. Prioritize useful, crawlable, source-backed answers and recognizable Eshaare entity details. Track organic queries, indexed pages, qualified enquiries and applications; AI answer citations/mentions can be supplementary observations.

**Verification queue [X/?]:** “geo-tagged images” is not established here as a ranking requirement; “use AI for SEO,” “optimize voice search,” “AI Mode optimization,” “zero-click targeting,” “H-A-R-O opportunities,” and “promote content socially” require a concrete audience/task and current source before becoming policy. Structured data should reflect visible, accurate page content; backlinks should be earned rather than purchased or manufactured. Core Web Vitals are one diagnostic among usability and content evidence. The screenshots do not confirm Google or Meta's 2026 rules.

### 10.3 Visible marketing prompt catalogue (items 23–99)

These slash labels are **ideas printed in a third-party carousel**, not installed ChatGPT commands, working agents or Eshaare automations. Group them as reusable prompt templates only after specifying Eshaare inputs, evidence, outputs, reviewers and metrics.

| Visible range | Category and labels | Eshaare use |
|---|---|---|
| 23–33 | Brand: `/brandpositioning`, `/valueproposition`, `/usp`, `/brandvoice`, `/brandmessage`, `/brandstory`, `/competitorpositioning`, `/differentiator`, `/brandpromise`, `/tagline`, `/elevatorpitch` | Maintain approved brand claims, service boundary and “Dream • Travel • Repeat.” |
| 34–44 | Content/social: `/contentstrategy`, `/contentcalendar`, `/socialstrategy`, `/reelideas`, `/postideas`, `/carousel`, `/hook`, `/caption`, `/contentrepurpose`, `/viralcontent`, `/engagement` | Draft country-specific education and turn verified guidance into formats; editorial review before posting. |
| 45–55 | Copy/ads: `/adcopy`, `/facebookad`, `/googlead`, `/instagramad`, `/landingpage`, `/headline`, `/salescopy`, `/emailcopy`, `/productcopy`, `/calltoaction`, `/aBtestcopy` | Generate claim-safe variants linked to a destination, fee, source date and campaign measurement. |
| 56–66 | Leads/sales: `/leadgen`, `/prospecting`, `/leadmagnet`, `/coldemail`, `/coldcall`, `/linkedinoutreach`, `/followup`, `/salespitch`, `/discoverycall`, `/qualification`, `/closing` | Qualify consented leads and draft consultant-reviewed outreach and follow-ups. |
| 67–77 | Objections: `/objectionhandler`, `/priceobjection`, `/trustbuilder`, `/urgency`, `/scarcity`, `/socialproof`, `/persuasion`, `/negotiation`, `/closingquestions`, `/dealrescue`, `/emailsequence` | Explain service fees and process honestly; use only real availability and approved testimonials. |
| 78–88 | Retention: `/welcomeemail`, `/nurture`, `/abandonedcart`, `/upsell`, `/crosssell`, `/retention`, `/winback`, `/referral`, `/marketingmetrics`, `/salesmetrics`, `/conversionaudit` | Segment by actual case/order status; suppress irrelevant or unconsented messages; measure repeat business. |
| 89–99 | Analytics/growth: `/roianalysis`, `/competitoranalysis`, `/swot`, `/pricingstrategy`, `/conversionoptimizer`, `/aBtest`, `/funneloptimizer`, `/automation`, `/partnerships`, `/scalemarketing`, `/marketingmastermind` | Analyze linked spend/CRM outcomes and propose bounded tests with an owner and acceptance measure. |

**Implementation template [P]:** Each selected prompt should specify purpose, required CRM/campaign/source inputs, permitted data fields, output format, factual citations and last checked date, forbidden visa guarantees, reviewer, trigger, destination for drafts, evaluation examples and success metric. Drafts must not silently send email, change campaign budgets, publish pages or contact clients.

**Suggested first five:** `/qualification` (lead rubric), `/followup` (human-approved response), `/conversionaudit` (CRM funnel), `/contentcalendar` (official-source-backed topics), `/aBtestcopy` (approved ad variants). These correspond to existing lead operations and website content work.

**Source register addition:** S8: user-supplied screenshots 218314.jpg, 217766.jpg, 217662.jpg, 217656.jpg, 217658.jpg, 217660.jpg, 217654.jpg, 217652.jpg, 217650.jpg, 217644.jpg, supplied 29 Sep 2026. The inline images were visible even though the accompanying scratch paths returned file-not-found errors.

## 11. Additional marketing and SEO screenshots — 29 September 2026 [X]

**Scope:** A second batch of ten visible screenshots: digital marketing channels, an SEO overview, technical SEO, analytics, off-page SEO, topical authority, query fan-out, visible facts/schema, a tool timeline and a service-business content strategy. They are conceptual references; the underlying site, complete carousels, current platform documentation and claimed statistics were not provided.

### 11.1 Channel map and measurement [P]

| Channel in graphic | Eshaare purpose | Outcome to record |
|---|---|---|
| Google Ads | Intent-led country/service enquiries | Qualified leads, cost per qualified lead, applications |
| Meta Ads | Destination education and lead capture | Form/WhatsApp starts, qualified leads, first reply and applications |
| LinkedIn Ads | B2B referrals and supplier/partner outreach | Qualified partner conversations and signed partnerships |
| SEO and content | Source-backed UAE-resident country and service pages | Relevant search clicks, enquiries, application starts |
| Email and WhatsApp | Consented follow-up and client updates | Delivered, replied, booked consultation, case progression |
| Affiliates, creators, YouTube and SMS | Selective distribution tests | Referred qualified leads, incremental conversions and costs |

The graphic prints “typical conversion rate” ranges by channel (Google 3–8%, Meta 1–5%, LinkedIn 2–6%, SEO 2–6%, email 3–7%, WhatsApp 5–15%, affiliate 1–5%, content 1–4%, YouTube 1–5%, influencer 1–5%, SMS 4–12%). **These are unattributed claims with undefined conversion event, audience and denominator. Do not use them as forecasts, targets or budget allocation inputs.** Establish Eshaare's own baseline from source → qualified lead → application → paid order, with a consistent attribution window and channel cost.

### 11.2 SEO operating questions

The overview screenshot frames keyword research, on-page SEO, technical SEO, distinct content, off-page discovery, analytics and AI search as questions. For each Eshaare page ask: What is the traveller trying to do? Does the first screen answer it? Is the page accessible and indexable? What first-hand service value and official evidence does it add? Can a visitor reach the next relevant page or contact route? Which qualified action followed?

The technical screenshot prompts an audit of architecture, crawl/index access, load experience, mobile use, XML sitemap/robots, structured data and broken pages. The “three clicks from homepage” line is a navigation heuristic, **not a universal rule**. The obscured line about AI crawlers and JavaScript should be verified with actual fetch/render tests for named crawlers; do not assume all assistants behave identically.

The analytics screenshot suggests GA4 traffic, Search Console impressions/clicks, stable ranking comparisons, user behavior, goal events and a review loop. For Eshaare, retain a dated change log and compare like-for-like periods. Reconcile GA4 lead events with CRM IDs and application outcomes, accounting for duplicate tags and consent gaps. Search impressions alone do not establish business growth.

The off-page screenshot suggests backlinks, relevant guest contributions, brand mentions, social distribution, local citations and community outreach. Assess referral usefulness and editorial quality. Verify office name/address/phone against current company details. Its “85% of high-intent mentions” statistic is unsourced and excluded from planning.

### 11.3 Topical authority map for country pages [P]

The two graphics propose **core service pages → related answers → internal links → research/compare/buy journey**. Apply it to one pilot destination first:

1. Inventory the current service page and its real offer, price, eligibility caveats and conversion path.
2. Collect actual Search Console queries, CRM questions and official-source requirements; identify repeated questions and content gaps.
3. Create or improve a concise core page and supporting pages only when their search intent differs. Example: “Japan visa assistance for UAE residents” → nationality-sensitive document checklist, fees/what is included, appointment process, processing uncertainty and a consultant contact path.
4. Link relevant supporting articles to the service page and to one another with descriptive anchors. Avoid forced links and duplicate thin pages.
5. Review dated official facts, visible company details, approved structured data and lead quality after publishing.

The graphic prescribes “AOR articles first, comparisons next, core pages last” and “10 to 20” sales pages; neither is a requirement. Eshaare should publish in the order that closes the most important real user and conversion gaps. “AOR” is the creator's label for “Areas of Relevance.”

The “query fan-out” slide illustrates follow-up intents around a question (best option, price, comparison, worth, problems, provider). Use it as a research checklist for a page where those concerns are genuinely relevant. It does not prove that answering every branch on one page ensures inclusion in AI search.

The “facts in both places” slide shows visible text matching schema data. Record the same verified legal name, office, phone, service scope and price in human-visible copy and any eligible structured data. Its example licence number is fictional to Eshaare and **must not** be copied. Validate schema types and current search guidance before deployment.

### 11.4 Tool timeline as a reference only

The infographic lists Google, WordPress, Google Analytics, Sheets, Search Console, Bing Webmaster Tools, Screaming Frog, Ahrefs, ChatGPT, Perplexity, Claude, Cursor, Gemini, Lovable, Claude Code and “Peec AI.” The dates and “AI Search begins” divider are an editorial graphic, not a vetted history or Eshaare stack inventory. Candidate uses: Search Console/GA4 for measured visibility and leads; a crawler for site checks; sheets for audits; AI tools for source-assisted drafts under review. Adoption, access and cost remain unverified.

**Source register addition:** S9: screenshots 217504.jpg, 217565.jpg, 217571.jpg, 217579.jpg, 217577.jpg, 217583.jpg, 217585.jpg, 217587.jpg, 217589.jpg, 217593.jpg, supplied 29 Sep 2026. The inline images were visible despite unavailable scratch upload paths.

## 12. Latitude.sh infrastructure candidate — 29 September 2026 [X]

**User reference:** https://www.latitude.sh/?utm_source=sp_auto_dm&utm_referrer=sp_auto_dm · canonical site: https://www.latitude.sh/. The query parameters indicate campaign/referrer tracking and are not required for the vendor reference. This is a **candidate provider**, not an Eshaare deployment or account audit.

**Offerings observed:** dedicated bare-metal CPU and GPU servers, general-purpose VMs, managed Kubernetes, object/block/file storage, managed PostgreSQL, private networking, firewall, DDoS protection, API/CLI/Terraform. The vendor homepage described 26 locations across five continents on the retrieval date. Its location listing did not show a UAE region in the available list; confirm exact product and region availability before deciding where client documents reside.

| Candidate Eshaare component | Latitude.sh product | Assessment |
|---|---|---|
| Website, client portal, CRM API, job worker | Small VM | Plausible single-host pilot; separate staging, backups, secrets, deployment and monitoring are still needed. |
| Transactional CRM/case database | Managed PostgreSQL | Plausible if chosen as the canonical database; vendor documents scheduled backups, monitoring, IP filtering and optional Supabase addon. Verify restore time, data location and migration plan. |
| Private visa document storage | Object storage | Plausible only after confirming bucket region, access control, encryption, retention, signed URL and recovery requirements. |
| High-load self-hosted model inference | Bare-metal GPU | Later option if sustained utilization and privacy requirements justify it; not a prerequisite for ordinary website, CRM or API-based AI features. |
| Multi-service cluster | Bare metal/Kubernetes | Operational overhead is premature for a first CRM/portal deployment unless measured scale demands it. |

**Public starting-price snapshot in USD, checked 29 Sep 2026:** VM small (4 vCPU, 16 GB RAM, 160 GB local) $0.09/hour or $69/month; VM medium (8 vCPU, 32 GB RAM, 320 GB local) $0.18/hour or $128/month. Managed PostgreSQL small (1 vCPU, 2 GB RAM, 50 GB, no replica) $19/month; medium (2 vCPU, 4 GB RAM, 100 GB, one replica) $85/month. Standard object storage $0.0085/GB and high-performance $0.024/GB as displayed, with additional conditions to check. Prices, available regions, taxes, reserved terms, bandwidth and product availability may change. Source: https://www.latitude.sh/pricing and https://www.latitude.sh/pricing/storage.

**Practical budget sketch [P]:** VM small + managed PostgreSQL small has a displayed base of **$88/month**, before object storage, backup/egress/other services, taxes and operational labor. This is not a quotation. A resilient production layout may need more than one application instance, a stronger database plan and tested off-site recovery.

**Decision gate:** obtain exact region and data residency, compute/storage availability, contract/DPA, backup retention and restore test, failure-domain design, network path/latency for UAE clients, and total monthly cost. Compare against the current hosting/Supabase stack using the same application load and support requirements. No migration or DNS change follows from merely recording this vendor.

**Source register addition:** S10: Latitude.sh homepage, pricing, storage pricing, locations and managed database documentation, accessed 29 September 2026. Primary URLs: https://www.latitude.sh/ ; https://www.latitude.sh/pricing ; https://www.latitude.sh/pricing/storage ; https://www.latitude.sh/locations ; https://www.latitude.sh/docs/managed-databases .

## 13. Screenshot intake: web resources, cybersecurity repositories, coding and AI concepts — 30 September 2026 [X]

**Scope and evidence:** Ten user-supplied screenshots: one list of 20 web tools; six slides from a “80 Cybersecurity GitHub Repositories” carousel (categories 01–06); one Claude Code concepts infographic; one LLM training/inference workflow; and one free coding-learning links graphic. The images are source material only. They do not prove that a site, repository, feature, price or service is current or safe. Recheck ownership, maintenance, terms, security and exact URLs before use. Cybersecurity tools below are catalogued for authorized defensive learning and controlled labs only; no company target is authorized by this list.

### 13.1 General web tools from the first graphic

| Resource shown | Stated purpose in image | Eshaare fit / handling |
|---|---|---|
| [12ft.io](https://12ft.io/) | Paywall bypass | Exclude from the company workflow. Use licensed or openly available sources; do not use to evade publisher access controls. |
| [Library Genesis](https://libgen.is/) | Textbook downloads | Exclude; legality and copyright concerns. Use a publisher, library or open textbook source. |
| [Sci-Hub](https://sci-hub.se/) | Research paper access | Exclude; use open-access copies, institutional access or contact authors. |
| [AlternativeTo](https://alternativeto.net/) | App alternatives | Discovery only; independently verify security, privacy and current licensing. |
| [JustWatch](https://www.justwatch.com/) | Streaming availability | Personal entertainment, no operational role. |
| [Internet Archive](https://archive.org/) | Historical webpages and digital collections | Research and web-history reference; respect item rights and access conditions. |
| [Project Gutenberg](https://www.gutenberg.org/) | Public-domain books | Learning resource; check the relevant country’s copyright status. |
| [PDF Drive](https://www.pdfdrive.com/) | PDF downloads | Do not treat as an authorized source; verify rights and file safety. Prefer publisher and official sources. |
| [Open Culture](https://www.openculture.com/) | Free courses and cultural resources | Discovery index; confirm enrollment terms and course provider. |
| [WolframAlpha](https://www.wolframalpha.com/) | Computation and factual queries | Useful for calculations and cross-checks, not a substitute for official visa guidance or source citations. |
| [Photopea](https://www.photopea.com/) | Browser image editing | Potential quick design tool; avoid uploading client passports, visas or other personal files without an approved privacy review. |
| [Squoosh](https://squoosh.app/) | Image compression | Candidate for public web images; test output and local/browser processing before use. |
| [remove.bg](https://www.remove.bg/) | Background removal | Candidate for marketing assets; use only non-sensitive images or after privacy review. |
| [Cleanup.pictures](https://cleanup.pictures/) | Remove objects in photos | Candidate for public creative editing; keep client documents and personal images out. |
| [Unscreen](https://www.unscreen.com/) | Video background removal | Candidate creative tool; verify current product status, terms and upload handling. |
| [Carbon](https://carbon.now.sh/) | Code images | Candidate for shareable code snippets; inspect screenshots for tokens, client information and internal URLs first. |
| [Ray.so](https://ray.so/) | Code screenshots | Same privacy review as Carbon; use sanitized snippets only. |
| [Shots](https://shots.so/) | Product mockups | Candidate for sanitized UI mockups; never expose live lead or client records. |
| [Smartmockups](https://smartmockups.com/) | Product mockups | Candidate design tool; verify current availability, terms and uploaded-asset handling. |
| [Have I Been Pwned](https://haveibeenpwned.com/) | Check exposed email accounts | Useful for a user-initiated security check. Do not upload client addresses as a bulk lookup; apply privacy policy and current service terms. |

The “Google doesn't want you to know” headline is promotional. It does not establish endorsement by Google or guarantee the tools are free, lawful, safe or available. The piracy/paywall-circumvention links are deliberately marked unsuitable for Eshaare use.

### 13.2 Cybersecurity repository index from six carousel slides

Treat repository names as a research index, not a vetted recommendation. Many tools can scan, enumerate, exploit or collect personal data. Use only on owned assets or within written authorization, isolated training labs and applicable law. Do not connect these tools to Eshaare production, client accounts, partner sites or third-party infrastructure without a separately approved security scope.

| Category in image | Repositories transcribed from the slides | Intended bounded context |
|---|---|---|
| Learning & knowledge | [HackTricks-wiki/hacktricks](https://github.com/HackTricks-wiki/hacktricks); [The-Art-of-Hacking/h4cker](https://github.com/The-Art-of-Hacking/h4cker); [enaqx/awesome-pentest](https://github.com/enaqx/awesome-pentest); [Hack-with-Github/Awesome-Hacking](https://github.com/Hack-with-Github/Awesome-Hacking); [sbilly/awesome-security](https://github.com/sbilly/awesome-security); [qazbnm456/awesome-web-security](https://github.com/qazbnm456/awesome-web-security); [blaCCkHatHacEEkr/PENTESTING-BIBLE](https://github.com/blaCCkHatHacEEkr/PENTESTING-BIBLE); [Hacker0x01/hacker101](https://github.com/Hacker0x01/hacker101); [farhanashrafdev/90DaysOfCyberSecurity](https://github.com/farhanashrafdev/90DaysOfCyberSecurity); [nahamsec/Resources-for-Beginner-Bug-Bounty-Hunters](https://github.com/nahamsec/Resources-for-Beginner-Bug-Bounty-Hunters) | Study references and intentionally scoped training. Review content and maturity before selecting a course. |
| Core pentest tools | [rapid7/metasploit-framework](https://github.com/rapid7/metasploit-framework); [sqlmapproject/sqlmap](https://github.com/sqlmapproject/sqlmap); [nmap/nmap](https://github.com/nmap/nmap); [projectdiscovery/nuclei](https://github.com/projectdiscovery/nuclei); [projectdiscovery/nuclei-templates](https://github.com/projectdiscovery/nuclei-templates); [vanhauser-thc/thc-hydra](https://github.com/vanhauser-thc/thc-hydra); [bettercap/bettercap](https://github.com/bettercap/bettercap); [maur0soria/dirsearch](https://github.com/maur0soria/dirsearch); [bee-san/RustScan](https://github.com/bee-san/RustScan); [zaproxy/zaproxy](https://github.com/zaproxy/zaproxy) | Authorized security assessment and defensive validation. Active scanning requires written scope and rate limits. |
| Recon & enumeration | [projectdiscovery/subfinder](https://github.com/projectdiscovery/subfinder); [projectdiscovery/httpx](https://github.com/projectdiscovery/httpx); [owasp-amass/amass](https://github.com/owasp-amass/amass); [laramies/theHarvester](https://github.com/laramies/theHarvester); [lissy93/web-check](https://github.com/lissy93/web-check); [s0md3v/Photon](https://github.com/s0md3v/Photon); [1N3/Sn1per](https://github.com/1N3/Sn1per); [blacklanternsecurity/bbot](https://github.com/blacklanternsecurity/bbot); [shadow1ng/fscan](https://github.com/shadow1ng/fscan); [shmilylty/OneForAll](https://github.com/shmilylty/OneForAll) | Asset inventory on domains and systems explicitly owned or authorized; public-data collection may still create privacy concerns. |
| OSINT & social intelligence | [jivoi/awesome-osint](https://github.com/jivoi/awesome-osint); [lockfale/OSINT-Framework](https://github.com/lockfale/OSINT-Framework); [sherlock-project/sherlock](https://github.com/sherlock-project/sherlock); [DataLux/Osintgram](https://github.com/DataLux/Osintgram); [smicallef/spiderfoot](https://github.com/smicallef/spiderfoot); [mxrch/GHunt](https://github.com/mxrch/GHunt); [qeeqbox/social-analyzer](https://github.com/qeeqbox/social-analyzer); [sundowndev/phoneinfoga](https://github.com/sundowndev/phoneinfoga); [megadose/holehe](https://github.com/megadose/holehe); [soxoj/maigret](https://github.com/soxoj/maigret) | Privacy-sensitive public-information research only with a defined lawful purpose. Avoid profiling clients, staff or travelers. |
| Payloads, labs & practice | [swisskyrepo/PayloadsAllTheThings](https://github.com/swisskyrepo/PayloadsAllTheThings); [danielmiessler/SecLists](https://github.com/danielmiessler/SecLists); [OWASP/CheatSheetSeries](https://github.com/OWASP/CheatSheetSeries); [shieldfy/API-Security-Checklist](https://github.com/shieldfy/API-Security-Checklist); [juice-shop/juice-shop](https://github.com/juice-shop/juice-shop); [digininja/DVWA](https://github.com/digininja/DVWA); [GTFOBins/GTFOBins.github.io](https://github.com/GTFOBins/GTFOBins.github.io); [apsdehal/awesome-ctf](https://github.com/apsdehal/awesome-ctf); [chaitin/xray](https://github.com/chaitin/xray); [GreyDGL/PentestGPT](https://github.com/GreyDGL/PentestGPT) | Prefer intentionally vulnerable local labs and defensive checklists. Do not copy payloads against live systems. |
| Mobile & reverse engineering | [MobSF/Mobile-Security-Framework-MobSF](https://github.com/MobSF/Mobile-Security-Framework-MobSF); [OWASP/mas](https://github.com/OWASP/mas); [radareorg/radare2](https://github.com/radareorg/radare2); [rizinorg/cutter](https://github.com/rizinorg/cutter); [x64dbg/x64dbg](https://github.com/x64dbg/x64dbg); [WerWolv/ImHex](https://github.com/WerWolv/ImHex); [horsicq/Detect-It-Easy](https://github.com/horsicq/Detect-It-Easy); [mytechnotalent/Reverse-Engineering](https://github.com/mytechnotalent/Reverse-Engineering); [mvt-project/mvt](https://github.com/mvt-project/mvt); [bee-san/Ciphey](https://github.com/bee-san/Ciphey) | App/device analysis in a lab or with owner consent; not a general Eshaare product requirement. |

The carousel’s “80 repositories” claim is only partly represented by the six supplied slides (60 entries visible). The remaining two category slides are absent. Repository names, owners, maintenance and safety have not been checked; some may have moved, become archived or changed scope. Avoid adding a repository to a build until its canonical URL, license, release activity, dependencies and security posture are reviewed.

### 13.3 Claude Code concepts infographic → portable agent design notes

The infographic names: `CLAUDE.md`, skills, subagents, MCP, hooks, commands, plan mode, context window, compaction, permissions, worktrees, prompt caching, tools, non-interactive runs, checkpointing, output styles, `settings.json`, background Bash, extended thinking and sandboxing. These are concepts shown by a third-party graphic and should not be treated as a current Claude Code specification or as installed features in Eshaare.

Portable implications for Eshaare agent work: keep durable project rules in versioned instructions; load task-specific procedures only when needed; define tool access by least privilege; isolate parallel changes; set clear approval gates for external actions; checkpoint and log long jobs; keep secrets out of prompts and outputs; and test a non-interactive run before scheduling it. The implementation and exact feature names depend on the selected product and version. Any agent that accesses client records, sends messages, changes ads, edits production data or deploys code needs explicit scopes, audit logs, rollback and a human approval boundary.

### 13.4 LLM lifecycle graphic → system map

The screenshot organizes an LLM into (1) offline training: data collection/cleaning, tokenization, embeddings, transformer attention/feed-forward layers, next-token prediction, pre-training, instruction tuning and alignment; (2) online inference: user prompt, tokenization, embeddings, transformer, logits/probabilities, decoding and generated response; and (3) production: model serving, API gateway, scaling, storage, monitoring, traces, usage, latency, quality, safety checks and user feedback.

For Eshaare, this is a conceptual map. A practical application can use a hosted model without training one. Start with source-backed retrieval and deterministic business rules; pass only the minimum necessary client data; validate structured output; log model/version, source and reviewer; set provider budgets; and keep visa eligibility/decisions, fee quotations, payments, client communication and production actions under consultant or owner review. Training a foundation model is not on the current implementation path.

### 13.5 Free coding and technical learning links

The image advertises these links. They are starting points rather than an evaluated curriculum; check current documentation, access terms and beginner fit before scheduling learning.

| Topic | Link shown |
|---|---|
| HTML | [html.com](https://html.com/) |
| CSS | [web.dev/learn/css](https://web.dev/learn/css/) |
| JavaScript | [javascript.info](https://javascript.info/) |
| React | [react.dev/learn](https://react.dev/learn/) |
| Vue | [learnvue.co](https://learnvue.co/) |
| Angular | [angular.dev/tutorials](https://angular.dev/tutorials) |
| Git | [git-scm.com/book](https://git-scm.com/book/en/v2) |
| Web3 | [learnweb3.io](https://learnweb3.io/) |
| Python | [learnpython.org](https://www.learnpython.org/) |
| SQL | [w3schools.com/sql](https://www.w3schools.com/sql/) |
| Blockchain | [cryptozombies.io](https://cryptozombies.io/) |
| Next.js | [nextjs.org/learn](https://nextjs.org/learn) |
| AI basics | [elementsofai.com](https://www.elementsofai.com/) |
| PHP | [phptherightway.com](https://phptherightway.com/) |
| APIs | [rapidapi.com/learn](https://rapidapi.com/learn) |
| Go | [learn-golang.org](https://learn-golang.org/) |
| Rust | [rust-lang.org/learn](https://www.rust-lang.org/learn) |
| Design patterns | [refactoring.guru](https://refactoring.guru/) |
| TypeScript | [typescriptlang.org/docs](https://www.typescriptlang.org/docs/) |
| C++ | [cplusplus.com/doc/tutorial](https://cplusplus.com/doc/tutorial/) |
| Java | [docs.oracle.com/javase/tutorial](https://docs.oracle.com/javase/tutorial/) |
| C# | [dotnet.microsoft.com/learn/csharp](https://dotnet.microsoft.com/learn/csharp) |
| Swift | [swift.org/learn](https://www.swift.org/learn/) |
| Django | [djangoproject.com/start](https://www.djangoproject.com/start/) |
| Flask | [flask.palletsprojects.com/tutorial](https://flask.palletsprojects.com/en/stable/tutorial/) |
| Docker | [docs.docker.com/get-started](https://docs.docker.com/get-started/) |
| Kubernetes | [kubernetes.io/docs/tutorials](https://kubernetes.io/docs/tutorials/) |
| Linux | [linuxjourney.com](https://linuxjourney.com/) |
| Cybersecurity | [tryhackme.com](https://tryhackme.com/) |
| DevOps | [roadmap.sh/devops](https://roadmap.sh/devops) |
| AWS | [aws.amazon.com/training](https://aws.amazon.com/training/) |
| Google Cloud | [cloudskillsboost.google](https://www.cloudskillsboost.google/) |
| Microsoft Azure | [microsoft.com/learn/azure](https://learn.microsoft.com/training/azure/) |

**Suggested Eshaare learning order:** HTML/CSS → JavaScript → React/Next.js → Git and code review → TypeScript → API and SQL basics → authentication, privacy and security → deployment/monitoring. Learn only what is needed for an owned project; cybersecurity practice belongs in authorized labs.

**Source register addition:** S11: ten screenshots supplied 30 September 2026: 218900.jpg, 218929.jpg, 218931.jpg, 218933.jpg, 218935.jpg, 218937.jpg, 218939.jpg, 218735.jpg, 218533.jpg and 218442.jpg. Some advertised websites and repository details are unverified; see this section before relying on any item.
