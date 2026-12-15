import React from "react";
import { motion } from "framer-motion";
import {
  Sparkles, Flame, TrendingUp, Users, MousePointerClick, Video, ArrowRight, Zap,
  Lightbulb, ScrollText, Search, Magnet, Package, CalendarDays, Clock, Trophy,
  CheckCircle2, Circle, BarChart3, Target, Wand2,
} from "lucide-react";
import { useStore } from "../lib/store.jsx";
import { Card, Badge, Button, Stat, Sparkline, BarChart, GaugeRing, Progress, CountUp, LinkA, cn } from "../components/ui.jsx";
import { genDailyIdeas, DAILY_CHALLENGE, TRENDING_REPORT } from "../lib/generators.js";
import { SAMPLE_PROJECTS, NICHES, GROWTH_SERIES } from "../lib/data.js";

const QUICK = [
  { id: "ideas", label: "Viral Ideas", desc: "Topic → hook → CTA", icon: Lightbulb, tint: "from-violet-500 to-indigo-500" },
  { id: "scripts", label: "AI Scripts", desc: "30s to 10-min", icon: ScrollText, tint: "from-indigo-500 to-sky-500" },
  { id: "seo", label: "SEO Generator", desc: "Titles, tags, keywords", icon: Search, tint: "from-sky-500 to-cyan-500" },
  { id: "hooks", label: "Hook Generator", desc: "Scroll-stopping openers", icon: Magnet, tint: "from-fuchsia-500 to-pink-500" },
  { id: "pack", label: "Content Pack", desc: "One topic, full kit", icon: Package, tint: "from-amber-500 to-orange-500" },
  { id: "competitor", label: "Competitor AI", desc: "Steal their strategy", icon: Users, tint: "from-emerald-500 to-teal-500" },
  { id: "thumbnail", label: "Thumbnail Score", desc: "CTR prediction", icon: Wand2, tint: "from-rose-500 to-pink-500" },
  { id: "schedule", label: "Best Time", desc: "Post at peak hours", icon: Clock, tint: "from-blue-500 to-indigo-500" },
];

export default function Dashboard({ navigate }) {
  const store = useStore();
  const ideas = genDailyIdeas(3);
  const report = TRENDING_REPORT();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const firstName = store.user?.name?.split(" ")[0] || "Creator";
  const projects = store.projects.length ? store.projects.slice(0, 4) : SAMPLE_PROJECTS;

  return (
    <div className="space-y-6">
      {/* ── Hero ─────────────────────────────────────────── */}
      <div className="noise-card relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 dark:border-white/[0.07] dark:bg-white/[0.03] md:p-8">
        <div className="mesh-glow pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-500/15 blur-3xl animate-float" />
        <div className="pointer-events-none absolute right-24 top-10 hidden h-36 w-36 rounded-full bg-ai-400/10 blur-2xl animate-float-slow md:block" />

        <div className="relative flex flex-wrap items-center justify-between gap-8">
          <div className="max-w-xl">
            <Badge color="violet" icon={Sparkles}>AI-powered creator workspace</Badge>
            <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white md:text-[38px]">
              {greeting}, {firstName} <span className="inline-block animate-float">👋</span>
              <br />
              <span className="text-gradient">Let's make today go viral.</span>
            </h1>
            <p className="mt-3 text-[14px] leading-relaxed text-slate-500 dark:text-slate-400">
              {report.summary}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Button size="lg" icon={Sparkles} onClick={() => navigate("ideas")}>
                Generate today's ideas
              </Button>
              <Button size="lg" variant="outline" icon={Flame} onClick={() => navigate("daily")}>
                Daily challenge · +380 XP
              </Button>
            </div>
          </div>

          {/* Growth score panel */}
          <div className="glass flex items-center gap-5 rounded-2xl p-5">
            <GaugeRing value={82} label="Growth Score" color="#8b5cf6" />
            <div className="space-y-2.5">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Streak</div>
                <div className="flex items-center gap-1.5 font-display text-lg font-extrabold text-slate-900 dark:text-white">
                  <Flame size={17} className="text-orange-500" /> {store.streak} days
                </div>
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Creator XP</div>
                <div className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
                  <CountUp value={store.xp} />
                </div>
                <Progress value={Math.min(100, (store.xp % 3000) / 30)} className="mt-1 w-28" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Stats ───────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Stat label="Total Views" value="1240000" delta="+18.2%" icon={TrendingUp} spark={[12, 19, 15, 24, 31, 28, 36, 42]} />
        <Stat label="Followers" value="48200" delta="+2,410" icon={Users} spark={[8, 12, 11, 18, 22, 20, 27, 33]} />
        <Stat label="Avg CTR" value="7.8" suffix="%" delta="+0.9%" icon={MousePointerClick} spark={[5, 6, 5.5, 6.4, 7, 6.8, 7.4, 7.8]} />
        <Stat label="Videos Published" value="148" delta="+6" icon={Video} spark={[2, 3, 3, 4, 4, 5, 5, 6]} />
        <Stat label="AI Generations" value="3920" delta="+214" icon={Sparkles} spark={[20, 28, 24, 35, 42, 38, 47, 55]} />
      </div>

      {/* ── Middle grid ─────────────────────────────────── */}
      <div className="grid gap-5 lg:grid-cols-3">
        {/* Performance */}
        <Card className="p-5 lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-[15px] font-bold text-slate-900 dark:text-white">Performance — last 14 days</h3>
              <p className="text-[12px] text-slate-500 dark:text-slate-400">Views across all connected platforms</p>
            </div>
            <div className="flex gap-2">
              <Badge color="violet">YouTube 52%</Badge>
              <Badge color="cyan">TikTok 31%</Badge>
              <Badge color="pink">Instagram 17%</Badge>
            </div>
          </div>
          <BarChart data={GROWTH_SERIES} labels={["D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8", "D9", "D10", "D11", "D12", "D13", "D14"]} highlightIndex={13} height={170} />
          <div className="mt-4 grid grid-cols-3 gap-3 border-t border-slate-200/70 pt-4 dark:border-white/[0.06]">
            {[
              ["Best video", "AI Agents Explained", "+412K views"],
              ["Best day", "Thursday", "6–8 PM"],
              ["Top niche", "AI & Technology", "2.4x average"],
            ].map(([k, v, s]) => (
              <div key={k}>
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{k}</div>
                <div className="mt-0.5 text-[12.5px] font-bold text-slate-800 dark:text-slate-100">{v}</div>
                <div className="text-[10.5px] text-emerald-600 dark:text-emerald-400">{s}</div>
              </div>
            ))}
          </div>
        </Card>

        {/* Daily challenge */}
        <Card className="flex flex-col p-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 text-white">
                <Trophy size={16} />
              </div>
              <div>
                <h3 className="font-display text-[14.5px] font-bold text-slate-900 dark:text-white">Daily Challenge</h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Resets in 6h 24m</p>
              </div>
            </div>
            <Badge color="amber">{store.challengeDone.length}/{DAILY_CHALLENGE.length}</Badge>
          </div>
          <div className="flex-1 space-y-1.5">
            {DAILY_CHALLENGE.map((c) => {
              const done = store.challengeDone.includes(c.id);
              return (
                <button
                  key={c.id}
                  onClick={() => store.toggleChallenge(c.id, c.xp)}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-xl border p-2.5 text-left transition",
                    done
                      ? "border-emerald-500/25 bg-emerald-500/8"
                      : "border-slate-200/80 hover:border-brand-300 dark:border-white/[0.07] dark:hover:border-brand-500/30"
                  )}
                >
                  {done ? (
                    <CheckCircle2 size={17} className="shrink-0 text-emerald-500" />
                  ) : (
                    <Circle size={17} className="shrink-0 text-slate-300 dark:text-slate-600" />
                  )}
                  <span className={cn("flex-1 text-[12px] font-medium leading-snug", done && "text-slate-400 line-through", "text-slate-700 dark:text-slate-200")}>
                    {c.task}
                  </span>
                  <Badge color={done ? "emerald" : "slate"}>+{c.xp} XP</Badge>
                </button>
              );
            })}
          </div>
          <Button variant="outline" size="sm" className="mt-3 w-full" icon={Target} onClick={() => navigate("daily")}>
            Open Creator Zone
          </Button>
        </Card>
      </div>

      {/* ── Quick launch ────────────────────────────────── */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-display text-[16px] font-bold text-slate-900 dark:text-white">Quick launch</h3>
          <LinkA onClick={() => navigate("pack")}>Try the full Content Pack →</LinkA>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {QUICK.map((q, i) => (
            <motion.button
              key={q.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.045, duration: 0.4 }}
              onClick={() => navigate(q.id)}
              className="glass card-hover group relative overflow-hidden rounded-2xl p-4 text-left"
            >
              <div className={cn("mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg", q.tint)}>
                <q.icon size={18} strokeWidth={2.3} />
              </div>
              <div className="text-[13.5px] font-bold text-slate-800 dark:text-slate-100">{q.label}</div>
              <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{q.desc}</div>
              <ArrowRight size={15} className="absolute bottom-4 right-4 text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-brand-500 dark:text-slate-600" />
            </motion.button>
          ))}
        </div>
      </div>

      {/* ── Bottom row ──────────────────────────────────── */}
      <div className="grid gap-5 lg:grid-cols-3">
        {/* Daily ideas */}
        <Card className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-display text-[14.5px] font-bold text-slate-900 dark:text-white">🔥 Fresh ideas for you</h3>
            <Badge color="violet" icon={Sparkles}>Updated today</Badge>
          </div>
          <div className="space-y-2.5">
            {ideas.map((idea) => (
              <div key={idea.id} className="rounded-xl border border-slate-200/80 p-3 transition hover:border-brand-300 dark:border-white/[0.07] dark:hover:border-brand-500/30">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[12.5px] font-semibold leading-snug text-slate-800 dark:text-slate-100 capitalize">{idea.topic}</p>
                  <Badge color="emerald">{idea.niche}</Badge>
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">{idea.why}</p>
              </div>
            ))}
          </div>
          <Button variant="ghost" size="sm" className="mt-3 w-full" icon={Zap} onClick={() => navigate("ideas")}>
            Generate 10 more ideas
          </Button>
        </Card>

        {/* Projects */}
        <Card className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-display text-[14.5px] font-bold text-slate-900 dark:text-white">Recent projects</h3>
            <LinkA onClick={() => navigate("profile")}>View all</LinkA>
          </div>
          <div className="space-y-2">
            {projects.map((p) => (
              <div key={p.id} className="flex items-center gap-3 rounded-xl border border-slate-200/80 p-2.5 dark:border-white/[0.07]">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-gradient-soft text-[15px]">
                  {p.type === "Script" ? "📜" : p.type === "SEO" ? "🔍" : p.type === "Hooks" ? "🧲" : "📦"}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12px] font-semibold text-slate-800 dark:text-slate-100">{p.title}</p>
                  <p className="text-[10.5px] text-slate-400">{p.type} · {p.platform} · {p.date || "Today"}</p>
                </div>
                <Badge color={p.score >= 90 ? "emerald" : "violet"}>{p.score}</Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* Trending niches */}
        <Card className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-display text-[14.5px] font-bold text-slate-900 dark:text-white">Niche heat index</h3>
            <LinkA onClick={() => navigate("trends")}>Trend center</LinkA>
          </div>
          <div className="space-y-3">
            {NICHES.slice(0, 6).map((n, i) => (
              <div key={n.id}>
                <div className="mb-1 flex items-center justify-between text-[11.5px]">
                  <span className="font-semibold text-slate-700 dark:text-slate-200">{n.emoji} {n.label}</span>
                  <span className="text-slate-400">{n.volume} views</span>
                </div>
                <Progress value={[96, 88, 81, 74, 69, 62][i]} color={i < 2 ? "brand" : i < 4 ? "sky" : "emerald"} />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
