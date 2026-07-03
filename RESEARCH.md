# Research Summary — Manifest App

This document contains all the knowledge gathered from deep research, to help any future agent continue building.

---

## Market Analysis

### Market Size
- Mental Wellness sector growing **12.4% annually** (2019-2024, GWI)
- Calm: **180M+ downloads**, 3M five-star reviews
- Headspace: **105M+ downloads** in 200+ countries

### Gap in Market
**No app combines manifestation + AI meditation + energy work as primary features.**

- Calm: mindfulness, sleep, music, movement — NO manifestation
- Headspace: mindfulness, stress — NO manifestation
- Aura Health: 15+ categories including some manifestation content — but NOT as primary focus
- Joe Dispenza: courses, retreats, Dr Joe Live ($99/yr) — NO mobile app, NO personalization, NO AI

### Closest Competitor: Aura Health
- Has manifestation and Reiki content
- But it's a broad platform, not manifestation-focused
- "Visualization" buried under "Personal Growth"

---

## Joe Dispenza Approach

### Core Principle
"Your personality creates your personal reality" — promises to help users "become the creator of your reality"

### What He Offers
- Love, health, abundance, freedom, wholeness
- Neuroscience language + meditation
- Retreats, online courses, Dr Joe Live (Q&A), supplements (BioSyntropy)

### Key Differentiator
Unlike mindfulness (stress reduction), Dispenza focuses on **creating reality** — active manifestation, not passive relaxation.

### IP Warning ⚠️
- Do NOT use his name, branding, or trademarked terms
- Work "inspired by" his approach
- Claims like "heal all conditions" create FTC/FDA regulatory risk
- Need careful language: "support your journey" not "heal/cure"

---

## Technology — AI Meditations

### Proven Feasible
- **Bliss Brain** (iOS): User picks goal → writes prompt → picks voice/music/length → AI generates script + synthesizes voice in real-time
- **Headspace Ebb**: AI chatbot that remembers conversations, identifies patterns, suggests personalized meditations

### Our Approach
- Use Claude API to generate meditation scripts based on:
  - User's manifestation goal (health/livelihood/relationships)
  - Day in journey (day 1 vs day 30 = different content)
  - User's mood/state (optional input)
- Initially: text-based meditations (read on screen)
- Later: TTS for audio meditations

---

## Business Model

### Proven Pattern (Headspace model)
- Free trial: 14 days
- Subscription: monthly / yearly
- B2B packages
- Student/family discounts
- HSA/FSA payment (US market)

### Our POC
- For POC: no payment — just prove the concept works
- Future: freemium → subscription

---

## POC Specifications

### What to Build
1. **Web App** (Next.js + Tailwind)
2. **Hebrew first** (RTL support from day 1)
3. **One 30-day manifestation journey**
4. **AI-generated personalized meditations** (Claude API)
5. **Three manifestation areas**: health (בריאות), livelihood (פרנסה), relationships (זיווג)

### Architecture
```
Frontend (Next.js / React)
├── Landing page (Hebrew)
├── Onboarding flow (choose what to manifest)
├── Daily journey view (day X of 30)
├── Meditation player (AI-generated text)
└── Progress tracker

Backend
├── User auth (simple — email/password or Google)
├── Journey engine (day-by-day content logic)
├── AI meditation generator (Claude API)
└── Database (user progress, preferences)
```

### Journey Structure (30 Days)
Design needed — suggested phases:
- Days 1-5: **Foundation** — setting intention, baseline meditation
- Days 6-15: **Building** — energy work, visualization
- Days 16-25: **Deepening** — longer meditations, more specific
- Days 26-30: **Integration** — gratitude, release, trust

### Tech Stack
- **Frontend**: Next.js 14+ (App Router), Tailwind CSS, TypeScript
- **Backend**: Next.js API routes
- **AI**: Claude API (Anthropic) for meditation generation
- **Database**: SQLite (POC) or Supabase
- **Auth**: NextAuth.js or simple custom
- **Deploy**: Vercel
- **Testing**: Vitest + Playwright

---

## Design Principles
- Hebrew RTL from day 1
- Calming, spiritual feel (not clinical)
- No direct health claims (regulatory risk)
- Simple, focused UX — one journey at a time
- Mobile-first responsive design

---

## Sources
- Global Wellness Institute (market data)
- Calm.com, Headspace.com (competitor analysis)
- Aura Health (closest competitor)
- drjoedispenza.com (approach analysis)
- Bliss Brain / Product Hunt (AI meditation proof)
- Deep research workflow results (June 2026)
