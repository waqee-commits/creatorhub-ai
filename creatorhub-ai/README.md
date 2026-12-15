# 🚀 CreatorHub AI — The All-in-One Creator Growth Platform

> **Live app:** running at the Arena preview (port 5173) — dark/light mode, fully responsive, 17 AI-powered tools.
>
> A premium SaaS workspace for YouTube, TikTok, Instagram Reels, Facebook Reels and Shorts creators —
> trend discovery, AI content generation, SEO optimization, competitor intelligence and daily
> retention loops in one dashboard.

---

## ✨ Highlights

| Area | What's inside |
|---|---|
| **AI Create** | Viral Idea Generator (11 niches), AI Script Generator (30s → 10 min with retention boosters), SEO Generator (titles/descriptions/hashtags/tags/keywords/thumbnail text for 4 platforms), AI Hook Generator (5 hook psychologies), **Content Pack Generator** (one topic → full publish-ready kit) |
| **Discover** | Trending Discovery Center (YouTube/TikTok/Instagram trends, viral hashtags, trending sounds, trending keywords, topics by country — hourly refresh), Daily Creator Zone (trend report, viral ideas, creator challenge with XP, keyword updates, AI suggestions) |
| **Grow** | YouTube SEO Toolkit (tags, keyword finder with volume/difficulty, ranking difficulty + SERP gaps, video optimization score), TikTok Growth Tool (3-tier hashtags, trend-cycle analysis, hooks, posting times), Instagram Reels Kit (captions, hashtag tiers, trends, growth tips), Competitor Analyzer, Thumbnail Analyzer (CTR/readability/color scores + suggestions), Best Posting Time (7×7 heatmap by country) |
| **Plan & Connect** | Drag-and-drop Content Calendar (month/week views, reminders), Community (discussions, success stories, AI prompt sharing, growth tips) |
| **Account** | Mock auth (Google/GitHub/TikTok/email), profile + saved projects + history, Plans & Billing (Free / Pro $29 / Enterprise $299 — Stripe-style), **Admin Panel** (users, subscriptions, revenue analytics, moderation queue) |
| **Retention loops** | Daily credits for free plan, 12-day streaks, Creator XP & levels, daily challenge checklist, daily idea refresh, notifications |

## 🎨 Design

- Modern premium SaaS UI with violet → indigo → cyan "AI gradient" brand system
- **Dark / light mode** (persisted), glassmorphism surfaces, mesh glows, micro-animations (Framer Motion)
- Fully responsive: mobile drawer nav, tablet & desktop dashboard layouts
- Custom SVG charts: sparklines, bar charts, gauge rings, activity heatmaps
- Inter + Sora typography, custom scrollbars, animated counters and page transitions

## 🛠 Tech stack

**Frontend:** React 18 + Vite 6 · Tailwind CSS v4 · Framer Motion · lucide-react icons
**App architecture:** hash router, React Context store (auth, plan, credits, projects, history, streaks, XP — persisted to localStorage)
**AI layer:** deterministic seeded generation engine (`src/lib/generators.js`) simulating the OpenAI/Gemini
pipeline (ideas, scripts, SEO, hooks, packs, competitor reports, thumbnail scoring, posting times) —
swap in real API calls in one module for production.
**Data layer:** `src/lib/data.js` mirrors the Postgres schema (users, projects, history, subscriptions,
analytics, moderation, trends) with realistic seed data.

**Production roadmap:** Node.js + Express API · PostgreSQL · Firebase Auth / Clerk · Stripe billing ·
OpenAI + Gemini model routing.

## ▶️ Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
```

## 📁 Structure

```
src/
├── App.jsx                 # hash router (19 routes)
├── index.css               # design system (Tailwind v4 theme + animations)
├── components/
│   ├── Layout.jsx          # sidebar, topbar, auth modal, notifications
│   └── ui.jsx              # Button, Card, GaugeRing, BarChart, Modal, …
├── lib/
│   ├── store.jsx           # global state (auth, credits, projects, streak…)
│   ├── generators.js       # AI generation engine (seeded, deterministic)
│   └── data.js             # trend/community/admin datasets
└── pages/                  # Dashboard, Ideas, Scripts, Seo, Hooks, ContentPack,
                            # Trends, Daily, Tools (YT/TikTok/IG), Competitor,
                            # Thumbnail, Schedule, Calendar, Community,
                            # Pricing, Admin, Profile
```
