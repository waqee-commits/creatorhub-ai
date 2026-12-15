import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Flame, Sparkles, Trophy, KeyRound, Lightbulb, RefreshCw, CheckCircle2, Circle,
  TrendingUp, TrendingDown, Zap, Star, CalendarCheck,
} from "lucide-react";
import { useStore } from "../lib/store.jsx";
import {
  ToolHeader, Card, Badge, Button, Progress, PanelTitle, EmptyState, Stat, cn,
} from "../components/ui.jsx";
import {
  genDailyIdeas, DAILY_CHALLENGE, genDailySuggestions, DAILY_KEYWORD_UPDATES, TRENDING_REPORT,
} from "../lib/generators.js";

export default function Daily({ navigate }) {
  const store = useStore();
  const [ideas, setIdeas] = useState(genDailyIdeas(3));
  const [ideasLoading, setIdeasLoading] = useState(false);
  const suggestions = genDailySuggestions();
  const keywords = DAILY_KEYWORD_UPDATES();
  const report = TRENDING_REPORT();
  const doneCount = store.challengeDone.length;
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  const refreshIdeas = () => {
    setIdeasLoading(true);
    setTimeout(() => {
      setIdeas(genDailyIdeas(3).map((i) => ({ ...i, id: i.id + Math.random() })));
      setIdeasLoading(false);
      store.toast("Fresh viral ideas generated for today ✓");
    }, 800);
  };

  return (
    <div className="space-y-6">
      <ToolHeader
        eyebrow="Daily Creator Zone · Come back every day"
        title="Your daily growth ritual"
        desc="Fresh trends, viral ideas, challenges and AI suggestions — everything that gives creators an unfair daily advantage. Keep your streak alive!"
        icon={Flame}
        right={
          <div className="flex items-center gap-3">
            <div className="glass flex items-center gap-2 rounded-2xl px-4 py-2.5">
              <Flame size={18} className="text-orange-500" />
              <div>
                <div className="font-display text-[17px] font-extrabold leading-none text-slate-900 dark:text-white">{store.streak} days</div>
                <div className="text-[9.5px] font-semibold uppercase tracking-wider text-slate-400">Current streak</div>
              </div>
            </div>
            <div className="glass flex items-center gap-2 rounded-2xl px-4 py-2.5">
              <Trophy size={18} className="text-amber-500" />
              <div>
                <div className="font-display text-[17px] font-extrabold leading-none text-slate-900 dark:text-white">{store.xp.toLocaleString()} XP</div>
                <div className="text-[9.5px] font-semibold uppercase tracking-wider text-slate-400">Creator level 8</div>
              </div>
            </div>
          </div>
        }
      />

      {/* Daily report */}
      <Card className="noise-card relative overflow-hidden p-6">
        <div className="mesh-glow pointer-events-none absolute inset-0" />
        <div className="relative flex flex-wrap items-start justify-between gap-5">
          <div className="max-w-2xl">
            <Badge color="rose" icon={Flame}>Daily Trending Report · {today}</Badge>
            <h2 className="mt-3 font-display text-[21px] font-extrabold leading-snug text-slate-900 dark:text-white">
              {report.summary}
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button size="sm" icon={TrendingUp} onClick={() => navigate("trends")}>Open trend center</Button>
              <Button size="sm" variant="outline" icon={CalendarCheck} onClick={() => navigate("calendar")}>Plan my week</Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/8 p-4">
              <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Breakout today</div>
              <div className="mt-2 space-y-1.5">
                {report.breakouts.slice(0, 3).map((b) => (
                  <div key={b.topic} className="text-[11.5px] font-semibold leading-snug text-slate-700 dark:text-slate-200 capitalize">
                    {b.topic.length > 34 ? b.topic.slice(0, 34) + "…" : b.topic}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-rose-500/25 bg-rose-500/8 p-4">
              <div className="text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">Losing steam</div>
              <div className="mt-2 space-y-1.5">
                {report.decline.map((d) => (
                  <div key={d} className="text-[11.5px] font-semibold leading-snug text-slate-700 dark:text-slate-200">
                    {d.length > 36 ? d.slice(0, 36) + "…" : d}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Daily viral ideas */}
        <Card className="p-5 lg:col-span-2">
          <PanelTitle
            icon={Lightbulb}
            title="Daily viral ideas"
            subtitle="Personalized to your niche · refreshes every 24h"
            action={
              <Button size="xs" variant="outline" icon={RefreshCw} onClick={refreshIdeas} disabled={ideasLoading}>
                {ideasLoading ? "Refreshing…" : "New ideas"}
              </Button>
            }
          />
          <div className="mt-4 space-y-3">
            {(ideasLoading ? [...Array(3)] : ideas).map((idea, i) =>
              ideasLoading ? (
                <div key={i} className="shimmer h-[92px] rounded-2xl" />
              ) : (
                <motion.div
                  key={idea.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="group rounded-2xl border border-slate-200/80 p-4 transition hover:border-brand-300 dark:border-white/[0.07] dark:hover:border-brand-500/30"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <Badge color="violet">{idea.niche}</Badge>
                        <Badge color="emerald" icon={Zap}>{idea.why}</Badge>
                      </div>
                      <p className="mt-2 text-[13.5px] font-bold capitalize leading-snug text-slate-900 dark:text-white">{idea.topic}</p>
                      <p className="mt-1 text-[11.5px] italic leading-relaxed text-slate-500 dark:text-slate-400">“{idea.hook}”</p>
                    </div>
                    <Button size="xs" variant="outline" onClick={() => navigate("ideas")}>Build this →</Button>
                  </div>
                </motion.div>
              )
            )}
          </div>
        </Card>

        {/* Challenge */}
        <Card className="flex flex-col p-5">
          <PanelTitle icon={Trophy} title="Daily Creator Challenge" subtitle={`Resets at midnight · ${doneCount}/${DAILY_CHALLENGE.length} done`} />
          <div className="mt-4 space-y-2">
            {DAILY_CHALLENGE.map((c) => {
              const done = store.challengeDone.includes(c.id);
              return (
                <button
                  key={c.id}
                  onClick={() => store.toggleChallenge(c.id, c.xp)}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-xl border p-3 text-left transition",
                    done
                      ? "border-emerald-500/25 bg-emerald-500/8"
                      : "border-slate-200/80 hover:border-brand-300 dark:border-white/[0.07] dark:hover:border-brand-500/30"
                  )}
                >
                  {done ? <CheckCircle2 size={17} className="shrink-0 text-emerald-500" /> : <Circle size={17} className="shrink-0 text-slate-300 dark:text-slate-600" />}
                  <span className={cn("flex-1 text-[11.5px] font-medium leading-snug text-slate-700 dark:text-slate-200", done && "text-slate-400 line-through")}>
                    {c.task}
                  </span>
                  <Badge color={done ? "emerald" : "slate"}>+{c.xp}</Badge>
                </button>
              );
            })}
          </div>
          <div className="mt-4">
            <div className="mb-1.5 flex items-center justify-between text-[10.5px] font-semibold text-slate-400">
              <span>Daily progress</span>
              <span>{Math.round((doneCount / DAILY_CHALLENGE.length) * 100)}%</span>
            </div>
            <Progress value={(doneCount / DAILY_CHALLENGE.length) * 100} />
            {doneCount === DAILY_CHALLENGE.length && (
              <div className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-center text-[12px] font-bold text-amber-600 dark:text-amber-400">
                🏆 All challenges complete! +380 XP earned
              </div>
            )}
          </div>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* AI suggestions */}
        <Card className="p-5 lg:col-span-2">
          <PanelTitle icon={Sparkles} title="Daily AI suggestions" subtitle="Personalized actions based on your analytics" />
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {suggestions.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="rounded-2xl border border-slate-200/80 p-4 transition hover:border-brand-300 dark:border-white/[0.07] dark:hover:border-brand-500/30"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[12.5px] font-bold leading-snug text-slate-900 dark:text-white">{s.title}</p>
                  <Badge color={s.impact === "high" ? "emerald" : s.impact === "medium" ? "amber" : "slate"}>{s.impact}</Badge>
                </div>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">{s.body}</p>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Keyword updates */}
        <Card className="p-5">
          <PanelTitle icon={KeyRound} title="Keyword updates" subtitle="Movement in your keyword set" />
          <div className="mt-4 space-y-2">
            {keywords.map((k) => (
              <div key={k.keyword} className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 px-3 py-2.5 dark:border-white/[0.07]">
                <span className="truncate text-[11.5px] font-semibold text-slate-700 dark:text-slate-200">{k.keyword}</span>
                <span className={cn("flex shrink-0 items-center gap-1 text-[11px] font-bold", k.status === "rising" ? "text-emerald-500" : "text-rose-500")}>
                  {k.status === "rising" ? <TrendingUp size={12} /> : <TrendingDown size={12} />} {k.change}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
