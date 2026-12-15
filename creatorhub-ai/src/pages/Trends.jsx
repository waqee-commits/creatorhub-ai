import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp, RefreshCw, Hash, Music, KeyRound, Globe, Youtube, Music2, Instagram,
  Flame, ArrowUpRight, Clock, Sparkles,
} from "lucide-react";
import { useStore } from "../lib/store.jsx";
import {
  ToolHeader, Card, Badge, Button, Tabs, Progress, Stat, EmptyState, PanelTitle, cn,
} from "../components/ui.jsx";
import {
  TREND_SOURCES, TRENDING_HASHTAGS, TRENDING_SOUNDS, TRENDING_KEYWORDS, COUNTRY_TOPICS, COUNTRIES,
} from "../lib/data.js";

const TABS = [
  { id: "youtube", label: "YouTube", emoji: "▶️" },
  { id: "tiktok", label: "TikTok", emoji: "🎵" },
  { id: "instagram", label: "Instagram", emoji: "📸" },
  { id: "hashtags", label: "Hashtags", emoji: "#️⃣" },
  { id: "sounds", label: "Sounds", emoji: "🎧" },
  { id: "keywords", label: "Keywords", emoji: "🔑" },
  { id: "country", label: "By Country", emoji: "🌍" },
];

const TAG_COLORS = { Breakout: "emerald", Rising: "amber", Steady: "slate" };

export default function Trends() {
  const store = useStore();
  const [tab, setTab] = useState("youtube");
  const [country, setCountry] = useState("US");
  const [refreshing, setRefreshing] = useState(false);
  const [stamp, setStamp] = useState("14 minutes ago");

  const refresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      setStamp("just now");
      store.toast("Trend data refreshed across 6 platforms ✓");
    }, 1100);
  };

  const TrendRow = ({ item, i }) => (
    <motion.div
      initial={{ opacity: 0, x: -14 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: i * 0.05, duration: 0.35 }}
      className="glass card-hover flex flex-wrap items-center gap-4 rounded-2xl p-4"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-lg shadow-brand-600/25">
        <span className="text-[13px] font-extrabold">{i + 1}</span>
      </div>
      <div className="min-w-[200px] flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-[13.5px] font-bold text-slate-900 dark:text-white">{item.title}</p>
          <Badge color={TAG_COLORS[item.tag] || "slate"}>{item.tag}</Badge>
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
          <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-semibold text-slate-500 dark:bg-white/[0.06] dark:text-slate-400">{item.category}</span>
          <span>📈 {item.volume} views</span>
          <span>{item.platform}</span>
        </div>
      </div>
      <div className="w-32">
        <div className="mb-1 text-right text-[11px] font-bold text-emerald-500">{item.growth}</div>
        <Progress value={item.velocity} color={item.velocity > 90 ? "emerald" : item.velocity > 75 ? "brand" : "sky"} />
      </div>
    </motion.div>
  );

  return (
    <div className="space-y-6">
      <ToolHeader
        eyebrow="Trending Discovery Center"
        title="What's going viral right now"
        desc="Real-time trend intelligence across YouTube, TikTok and Instagram — hashtags, sounds, keywords and country-level topics, updated every hour."
        icon={TrendingUp}
        right={
          <div className="flex flex-col items-end gap-2">
            <div className="flex items-center gap-2 text-[11px] text-slate-400">
              <Clock size={12} /> Updated {stamp}
            </div>
            <Button size="sm" variant="outline" icon={RefreshCw} onClick={refresh} disabled={refreshing}>
              {refreshing ? "Refreshing…" : "Refresh data"}
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Stat label="Breakout trends" value="23" delta="+7" icon={Flame} spark={[4, 6, 5, 9, 12, 10, 16, 23]} />
        <Stat label="Rising hashtags" value="142" delta="+18%" icon={Hash} spark={[60, 72, 80, 95, 110, 118, 130, 142]} />
        <Stat label="New sounds" value="58" delta="+12" icon={Music} spark={[12, 18, 22, 30, 38, 44, 51, 58]} />
        <Stat label="Countries tracked" value="42" icon={Globe} spark={[30, 32, 34, 36, 38, 40, 41, 42]} />
      </div>

      <Tabs tabs={TABS} value={tab} onChange={setTab} />

      {refreshing ? (
        <div className="grid gap-3">
          {[...Array(5)].map((_, i) => <div key={i} className="shimmer h-[76px] rounded-2xl" />)}
        </div>
      ) : (
        <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          {["youtube", "tiktok", "instagram"].includes(tab) && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 px-1">
                <Badge color="emerald" icon={ArrowUpRight}>Velocity = growth rate over 24h</Badge>
                <span className="text-[11px] text-slate-400">Tap any trend to build content with the Idea Generator</span>
              </div>
              {TREND_SOURCES[tab].map((item, i) => (
                <div key={item.title} onClick={() => store.toast(`“${item.title}” added to your idea queue ✓`)}>
                  <TrendRow item={item} i={i} />
                </div>
              ))}
            </div>
          )}

          {tab === "hashtags" && (
            <div className="grid gap-3 md:grid-cols-2">
              {TRENDING_HASHTAGS.map((h, i) => (
                <motion.div key={h.tag} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                  <Card hover className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-display text-[15px] font-bold text-slate-900 dark:text-white">{h.tag}</p>
                        <p className="mt-0.5 text-[11px] text-slate-400">{h.posts} posts · {h.platform}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-[12px] font-bold text-emerald-500">{h.growth}</div>
                        <div className="text-[10px] uppercase tracking-wider text-slate-400">heat {h.heat}</div>
                      </div>
                    </div>
                    <Progress value={h.heat} color={h.heat > 85 ? "emerald" : h.heat > 70 ? "brand" : "sky"} className="mt-3" />
                  </Card>
                </motion.div>
              ))}
            </div>
          )}

          {tab === "sounds" && (
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {TRENDING_SOUNDS.map((s, i) => (
                <motion.div key={s.name} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}>
                  <Card hover className="p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 to-violet-500 text-white">
                      <Music2 size={17} />
                    </div>
                    <p className="mt-3 text-[13px] font-bold text-slate-900 dark:text-white">{s.name}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-[10.5px] text-slate-400">
                      <Badge color="violet">{s.mood}</Badge>
                      <span>{s.uses}</span>
                      <span>· {s.duration}</span>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between">
                      <span className="text-[11.5px] font-bold text-emerald-500">{s.growth}</span>
                      <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[9.5px] font-semibold text-slate-500 dark:bg-white/[0.06] dark:text-slate-400">{s.platform}</span>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}

          {tab === "keywords" && (
            <Card className="p-5">
              <PanelTitle icon={KeyRound} title="Trending keywords" subtitle="Search demand moving fastest in the last 24 hours" />
              <div className="mt-4 space-y-2">
                {TRENDING_KEYWORDS.map((k, i) => (
                  <motion.div
                    key={k.keyword}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200/80 p-3 dark:border-white/[0.07]"
                  >
                    <span className="w-6 text-[11px] font-bold text-slate-300 dark:text-slate-600">{i + 1}</span>
                    <span className="min-w-[180px] flex-1 text-[12.5px] font-semibold text-slate-800 dark:text-slate-100">{k.keyword}</span>
                    <span className="text-[11.5px] text-slate-400">{k.volume}/mo</span>
                    <Badge color={k.difficulty < 40 ? "emerald" : k.difficulty < 60 ? "amber" : "rose"}>KD {k.difficulty}</Badge>
                    {k.trend === "up" ? (
                      <Badge color="emerald" icon={TrendingUp}>rising</Badge>
                    ) : k.trend === "down" ? (
                      <Badge color="rose">falling</Badge>
                    ) : (
                      <Badge color="slate">steady</Badge>
                    )}
                  </motion.div>
                ))}
              </div>
            </Card>
          )}

          {tab === "country" && (
            <Card className="p-5">
              <PanelTitle icon={Globe} title="Trending topics by country" subtitle="Localized trend data refreshed daily" />
              <div className="mt-4 flex flex-wrap gap-2">
                {COUNTRIES.slice(0, 12).map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setCountry(c.id)}
                    className={cn(
                      "flex items-center gap-2 rounded-xl border px-3 py-2 text-[12px] font-semibold transition",
                      country === c.id
                        ? "border-transparent text-white shadow-md"
                        : "border-slate-200 text-slate-600 hover:border-brand-300 dark:border-white/[0.07] dark:text-slate-300"
                    )}
                    style={country === c.id ? { backgroundImage: "linear-gradient(92deg,#7c3aed,#6366f1)" } : undefined}
                  >
                    <span className="text-[15px]">{c.flag}</span> {c.label}
                  </button>
                ))}
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {(COUNTRY_TOPICS[country] || []).map((t, i) => (
                  <motion.div
                    key={t}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="noise-card rounded-2xl border border-slate-200/80 p-4 dark:border-white/[0.07]"
                  >
                    <div className="flex items-center justify-between">
                      <Badge color="violet">#{i + 1} in {country}</Badge>
                      <Sparkles size={13} className="text-brand-400" />
                    </div>
                    <p className="mt-2 text-[13.5px] font-bold text-slate-900 dark:text-white">{t}</p>
                    <button
                      onClick={() => store.toast(`“${t}” sent to the Idea Generator ✓`)}
                      className="mt-2 text-[11px] font-semibold text-brand-500 hover:underline"
                    >
                      Generate content for this →
                    </button>
                  </motion.div>
                ))}
              </div>
            </Card>
          )}
        </motion.div>
      )}
    </div>
  );
}
