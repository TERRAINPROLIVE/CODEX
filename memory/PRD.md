# BEDROCK — PRD

> Working title: **BEDROCK** — *The Quoting Terminal for Ground Trades*
> AI feature: **SUBGRADE AI** — Hidden Cost Intelligence

## Original Problem Statement
Premium mobile-first SaaS for Australian contractors (landscaping, concreting, earthmoving,
small civil, site prep, drainage, retaining walls). Helps tradies create fast, accurate,
profitable quotes onsite from their phone. Dark fintech / Binance-style aesthetic with
gold accents. Avoid the name *TerrainPro* — fresh original brand required.

## Brand
- **Name:** BEDROCK (single strong word, financial bedrock + literal ground reference)
- **Tagline:** "The Quoting Terminal for Ground Trades"
- **AI Engine:** SUBGRADE AI (civil-eng term for the layer beneath = perfect metaphor for hidden costs)
- **Palette:** #0A0A0B bg, #131316 surface, gold #F0B90B / #FCD535, white text, muted grey
- **Fonts:** Sora (display), Manrope (body), JetBrains Mono (numbers/data)

## Target Users
Australian contractors, concreters, landscapers, earthmoving operators, small civil
crews, owner-operators, trade businesses needing fast onsite quoting.

## Architecture
Frontend-only React prototype (mock data). FastAPI backend untouched/reserved for
future integrations. Mobile-first shell (max-width 480px) with bottom nav + floating
gold FAB.

```
/app/frontend/src/
├── App.js                  (router)
├── index.css               (BEDROCK theme, fonts, components)
├── components/
│   ├── Layout.jsx          (mobile shell + bottom nav + FAB)
│   └── Logo.jsx            (BEDROCK mark)
├── pages/
│   ├── Dashboard.jsx       (greeting, snapshot, pipeline, SUBGRADE AI card, activity)
│   ├── QuoteBuilder.jsx    (5-step flow)
│   ├── Clients.jsx
│   ├── Jobs.jsx
│   ├── Pipeline.jsx
│   ├── AICostReview.jsx    (SUBGRADE AI deep view)
│   ├── Settings.jsx
│   └── More.jsx
└── data/
    ├── mockData.js         (clients, jobs, quotes, risks)
    └── jobTypes.js         (3 trade categories × ~10 job types, smart Q-sets)
```

## Implemented (2026-01)
- ✅ Dashboard: header + bell badge, greeting, follow-up alert, search, gold "New Quote" CTA,
  3 quick actions, business snapshot (4 stats), quote pipeline (4 stages with counts),
  **SUBGRADE AI hidden-cost card** with margin risk tag, detected risks & review CTA,
  recent activity list
- ✅ Quote Builder — 5 steps with progress bar:
  1. Client & Scope — client form + 3 expandable trade categories + multi-select job types
  2. Site Measurements — smart question sets per job (slab, site-cut, retaining-wall + default)
  3. **SUBGRADE AI Review** — detected risks, allowance, margin protection toggle
  4. AI Quote — labour/materials/machinery/disposal/delivery/margin/GST breakdown + total
  5. Send Quote — polished client-ready preview with inclusions/exclusions/deposit
- ✅ Clients page (avatars, jobs, value)
- ✅ Jobs page (status filters, address, scheduled/in-progress/completed)
- ✅ Pipeline page (stage filters, risk tags, pipeline value)
- ✅ SUBGRADE AI page (hero metrics, live alerts, 15 detection vectors)
- ✅ Settings (business, quoting/AI, integrations placeholders)
- ✅ More page (links to all sections)
- ✅ Bottom nav (Home / Quotes / Jobs / Clients / More) + floating gold FAB
- ✅ data-testid attributes across all interactive elements

## Design Highlights
- Dark fintech command-centre vibe (Binance/TradingView feel)
- Gold gradient buttons with glow shadow
- Pulse-dot live indicators on margin risks
- Hairline gold accent on premium cards
- Tabular mono numbers for $ amounts
- Pill tags (gold/green/red/amber) for status
- Subtle grain overlay + radial gold glow on background

## Backlog / Future Integrations
- P1: Wire backend FastAPI endpoints (quotes, clients, jobs)
- P1: AI quote generation (OpenAI/Claude via Emergent LLM key)
- P1: Photo upload (site photos)
- P2: PDF quote generation
- P2: Client quote-acceptance flow (public link)
- P2: Google Maps location pricing
- P2: Xero / Stripe integrations
- P2: Calendar scheduling
- P3: Supplier/material price feeds

## Smart Enhancement (suggested)
A **shareable client-facing quote link** (e.g. `bedrock.app/q/Q-0245`) where the client
sees a beautifully branded quote, can accept with a tap, and triggers a Stripe deposit
collection. This single feature converts quotes into cash on the same day — directly
improving cash flow for contractors and giving BEDROCK a strong viral loop (every
client sees the brand on a polished link).

## Next Action Items
1. User review of brand & visual direction
2. Choose which integration to wire first (AI quote gen vs. photo uploads vs. PDF)
3. Hook up backend persistence for clients/quotes/jobs
