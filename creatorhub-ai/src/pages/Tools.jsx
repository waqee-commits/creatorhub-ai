import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Wrench, Music2, Instagram, Sparkles, Hash, KeyRound, Gauge, Target, Clock, TrendingUp,
  Copy, Bookmark, CheckCircle2, AlertTriangle, Zap, Flame, BarChart3, Search, Wand2, Lightbulb,
} from "lucide-react";
import { useStore } from "../lib/store.jsx";
import {
  ToolHeader, Card, Badge, Button, Input, Field, Tabs, Select, CopyButton, GeneratingOverlay,
  EmptyState, PanelTitle, GaugeRing, Progress, BarChart, Stat, cn,
} from "../components/ui.jsx";
import { genTags, genKeywords, genHooks, genSeo, genPostingTimes, hashStr, rng, pickN } from "../lib/generators.js";
import { COUNTRIES } from "../lib/data.js";

/* ═══════════════════════════════════════════════════════════
   YOUTUBE SEO TOOLKIT
   ═══════════════════════════════════════════════════════════ */
const YT_TABS = [
  { id: "tags", label: "Tag Generator", emoji: "🏷️" },
  { id: "keywords", label: "Keyword Finder", emoji: "🔍" },
  { id: "difficulty", label: "Ranking Difficulty", emoji: "📊" },
  { id: "score", label: "Video Score", emoji: "✅" },
];

const SCORE_CHECKS = [
  { id: "title", label: "Keyword in first 40 characters of title", weight: 18 },
  { id: "hook", label: "Hook delivered within first 8 seconds", weight: 16 },
  { id: "desc", label: "Description contains 150+ words and 3 keywords", weight: 12 },
  { id: "tags", label: "12–15 tags with 1 exact-match primary keyword", weight: 10 },
  { id: "thumb", label: "Thumbnail text under 4 words with high contrast", weight: 14 },
  { id: "chapters", label: "Chapters / timestamps added", weight: 8 },
  { id: "cta", label: "Verbal + visual CTA before 60% mark", weight: 10 },
  { id: "cards", label: "End screens + cards point to a next video", weight: 12 },
];

export function YouTubeSEO() {
  const store = useStore();
  const [tab, setTab] = useState("tags");
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [tags, setTags] = useState([]);
  const [keywords, setKeywords] = useState([]);
  const [diffKeyword, setDiffKeyword] = useState("");
  const [diff, setDiff] = useState(null);
  const [checks, setChecks] = useState({});
  const [saved, setSaved] = useState(false);

  const run = (fn) => {
    if (!store.spendCredits(1)) {
      store.toast("Daily credit limit reached — upgrade to Pro for unlimited generations", "error");
      return;
    }
    setLoading(true);
    setTimeout(() => { fn(); setLoading(false); }, 850);
  };

  const analyzeDifficulty = () => {
    const k = diffKeyword.trim() || "how to grow on youtube";
    run(() => {
      const r = rng("diff:" + k);
      const difficulty = Math.floor(r() * 70) + 15;
      setDiff({
        keyword: k,
        difficulty,
        volume: `${Math.floor(r() * 90 + 8) * 100}`.replace(/\B(?=(\d{3})+(?!\d))/g, ","),
        results: `${(r() * 8 + 0.2).toFixed(1)}M`,
        avgViews: `${Math.floor(r() * 400 + 24)}K`,
        topChannelScore: Math.floor(r() * 30 + 65),
        verdict: difficulty < 35 ? "Low competition — go for it now" : difficulty < 60 ? "Medium competition — win with a sharper angle" : "High competition — target a long-tail variant",
        serp: pickN(rng(k), ["Strong titles but weak thumbnails in top 5", "Top results are all 2+ years old — freshness gap", "No Shorts ranking for this keyword yet", "Top 3 channels have 500K+ subs — authority gap", "Most results miss the 'beginner' intent"], 3),
      });
    });
  };

  const scoreValue = SCORE_CHECKS.reduce((acc, c) => acc + (checks[c.id] ? c.weight : 0), 0);

  return (
    <div className="space-y-6">
      <ToolHeader
        eyebrow="YouTube SEO Toolkit"
        title="Dominate YouTube search & suggested"
        desc="Tag generation, keyword research, ranking difficulty, competitor gaps and a full video optimization score — the complete YouTube SEO workflow."
        icon={Wrench}
        right={<Badge color="rose" icon={TrendingUp}>Used on 4.2M videos</Badge>}
      />
      <Tabs tabs={YT_TABS} value={tab} onChange={setTab} />

      {tab === "tags" && (
        <Card className="p-5">
          <PanelTitle icon={Hash} title="Tag Generator" subtitle="SEO tags optimized for YouTube's ranking signals" />
          <div className="mt-4 flex flex-wrap gap-3">
            <Input placeholder="e.g. ai tools for youtube" value={topic} onChange={(e) => setTopic(e.target.value)} className="max-w-md flex-1" />
            <Button icon={Sparkles} onClick={() => run(() => { const t = topic.trim() || "youtube growth strategy"; setTags(genTags(t, 15)); store.pushHistory("YouTube Tag Generator", t); })}>
              Generate tags
            </Button>
          </div>
          {loading ? (
            <div className="mt-4 space-y-2">{[...Array(4)].map((_, i) => <div key={i} className="shimmer h-9 rounded-xl" />)}</div>
          ) : tags.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-5">
              <div className="flex flex-wrap gap-2">
                {tags.map((t, i) => (
                  <motion.span
                    key={t + i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className={cn("rounded-lg px-3 py-1.5 text-[12px] font-semibold transition hover:scale-105", i < 3 ? "bg-brand-gradient text-white shadow-md" : "bg-brand-500/10 text-brand-600 dark:text-brand-300")}
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2">
                <CopyButton text={tags.join(", ")} label="Copy all tags" />
                <Button size="xs" variant="outline" icon={Bookmark} onClick={() => store.saveProject({ type: "SEO", title: `Tags — ${topic || "youtube growth strategy"}`, platform: "YouTube", score: 90 })}>Save</Button>
                <Badge color="emerald">Perfect length: {tags.join(", ").length}/500 chars</Badge>
              </div>
            </motion.div>
          )}
        </Card>
      )}

      {tab === "keywords" && (
        <Card className="p-5">
          <PanelTitle icon={KeyRound} title="Keyword Finder" subtitle="Search volume, difficulty and opportunity score" />
          <div className="mt-4 flex flex-wrap gap-3">
            <Input placeholder="e.g. video editing tips" value={topic} onChange={(e) => setTopic(e.target.value)} className="max-w-md flex-1" />
            <Button icon={Search} onClick={() => run(() => { const t = topic.trim() || "video editing"; setKeywords(genKeywords(t, 8)); store.pushHistory("Keyword Finder", t); })}>
              Find keywords
            </Button>
          </div>
          {loading ? (
            <div className="mt-4 space-y-2">{[...Array(5)].map((_, i) => <div key={i} className="shimmer h-10 rounded-xl" />)}</div>
          ) : keywords.length > 0 && (
            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-200/80 text-[10px] uppercase tracking-wider text-slate-400 dark:border-white/[0.07]">
                    <th className="pb-2.5 font-bold">Keyword</th>
                    <th className="pb-2.5 font-bold">Volume</th>
                    <th className="pb-2.5 font-bold">Difficulty</th>
                    <th className="pb-2.5 font-bold">Competition</th>
                    <th className="pb-2.5 font-bold">CPC</th>
                    <th className="pb-2.5 font-bold">Trend</th>
                    <th className="pb-2.5" />
                  </tr>
                </thead>
                <tbody>
                  {keywords.map((k, i) => (
                    <motion.tr key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }} className="border-b border-slate-100 last:border-0 dark:border-white/[0.04]">
                      <td className="py-3 text-[12.5px] font-semibold text-slate-800 dark:text-slate-100">{k.keyword}</td>
                      <td className="py-3 text-[12px] text-slate-500">{k.volume}/mo</td>
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <Progress value={k.difficulty} color={k.difficulty < 40 ? "emerald" : k.difficulty < 65 ? "amber" : "rose"} className="w-14" />
                          <span className="text-[11px] font-bold text-slate-500">{k.difficulty}</span>
                        </div>
                      </td>
                      <td className="py-3"><Badge color={k.competition === "Low" ? "emerald" : k.competition === "Medium" ? "amber" : "rose"}>{k.competition}</Badge></td>
                      <td className="py-3 text-[12px] text-slate-500">{k.cpc}</td>
                      <td className="py-3 text-[12px]">{k.trend === "up" ? <span className="text-emerald-500">▲</span> : k.trend === "down" ? <span className="text-rose-500">▼</span> : <span className="text-slate-400">—</span>}</td>
                      <td className="py-3"><CopyButton text={k.keyword} /></td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      )}

      {tab === "difficulty" && (
        <div className="grid gap-5 lg:grid-cols-2">
          <Card className="p-5">
            <PanelTitle icon={Gauge} title="Ranking Difficulty" subtitle="How hard is it to rank for this keyword?" />
            <div className="mt-4 flex flex-wrap gap-3">
              <Input placeholder="Enter a target keyword…" value={diffKeyword} onChange={(e) => setDiffKeyword(e.target.value)} onKeyDown={(e) => e.key === "Enter" && analyzeDifficulty()} className="flex-1" />
              <Button icon={Sparkles} onClick={analyzeDifficulty}>Analyze</Button>
            </div>
            {loading ? (
              <div className="mt-6 flex justify-center"><div className="shimmer h-32 w-32 rounded-full" /></div>
            ) : diff ? (
              <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="mt-6 flex flex-col items-center">
                <GaugeRing
                  value={diff.difficulty}
                  size={150}
                  stroke={13}
                  label="Difficulty"
                  sublabel={diff.verdict.split("—")[0]}
                  color={diff.difficulty < 35 ? "#10b981" : diff.difficulty < 60 ? "#f59e0b" : "#f43f5e"}
                />
                <p className="mt-3 text-center text-[12.5px] font-semibold text-slate-700 dark:text-slate-200">{diff.verdict}</p>
                <div className="mt-4 grid w-full grid-cols-2 gap-3">
                  {[["Search volume", `${diff.volume}/mo`], ["Total results", diff.results], ["Avg top-10 views", diff.avgViews], ["Top channel strength", diff.topChannelScore]].map(([k, v]) => (
                    <div key={k} className="rounded-xl border border-slate-200/80 p-3 text-center dark:border-white/[0.07]">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{k}</div>
                      <div className="mt-1 font-display text-[16px] font-extrabold text-slate-900 dark:text-white">{v}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <EmptyState icon={Gauge} title="Enter a keyword to see its difficulty" desc="We analyze SERP strength, content quality and channel authority." />
            )}
          </Card>

          <Card className="p-5">
            <PanelTitle icon={Target} title="SERP opportunity analysis" subtitle="Where the gaps are — if you've analyzed a keyword" />
            {diff ? (
              <div className="mt-4 space-y-3">
                {diff.serp.map((s, i) => (
                  <div key={i} className="flex items-start gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/8 p-3.5">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-500" />
                    <p className="text-[12.5px] leading-relaxed text-slate-700 dark:text-slate-200">{s}</p>
                  </div>
                ))}
                <div className="rounded-xl border border-brand-500/25 bg-brand-gradient-soft p-3.5">
                  <p className="text-[12px] leading-relaxed text-slate-700 dark:text-slate-200">
                    <strong>💡 Strategy:</strong> Publish within 5 days while this keyword's freshness gap is open, and target “{diff.keyword}” as an exact match in your title.
                  </p>
                </div>
              </div>
            ) : (
              <EmptyState icon={Target} title="No keyword analyzed yet" desc="Run a difficulty analysis to see competitor gaps and opportunities." />
            )}
          </Card>
        </div>
      )}

      {tab === "score" && (
        <div className="grid gap-5 lg:grid-cols-3">
          <Card className="p-5 lg:col-span-2">
            <PanelTitle icon={CheckCircle2} title="Video Optimization Score" subtitle="Check everything your video has before publishing" />
            <div className="mt-4 space-y-2">
              {SCORE_CHECKS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setChecks((p) => ({ ...p, [c.id]: !p[c.id] }))}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl border p-3.5 text-left transition",
                    checks[c.id] ? "border-emerald-500/25 bg-emerald-500/8" : "border-slate-200/80 hover:border-brand-300 dark:border-white/[0.07]"
                  )}
                >
                  <div className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 text-[10px] font-bold", checks[c.id] ? "border-emerald-500 bg-emerald-500 text-white" : "border-slate-300 dark:border-white/15")}>
                    {checks[c.id] ? "✓" : ""}
                  </div>
                  <span className={cn("flex-1 text-[12.5px] font-medium text-slate-700 dark:text-slate-200", checks[c.id] && "text-slate-400 dark:text-slate-400")}>{c.label}</span>
                  <Badge color={checks[c.id] ? "emerald" : "slate"}>{c.weight} pts</Badge>
                </button>
              ))}
            </div>
          </Card>
          <Card className="flex flex-col items-center justify-center p-6">
            <GaugeRing value={scoreValue} size={160} stroke={14} label="Optimization" color={scoreValue >= 80 ? "#10b981" : scoreValue >= 50 ? "#f59e0b" : "#f43f5e"} />
            <p className="mt-4 text-center text-[12.5px] font-semibold text-slate-600 dark:text-slate-300">
              {scoreValue >= 80 ? "🚀 Ready to publish — this video is optimized to rank." : scoreValue >= 50 ? "Good start — check the remaining items to maximize reach." : "Add the missing optimizations to boost your reach."}
            </p>
            <Button variant="outline" size="sm" className="mt-4" icon={Bookmark} onClick={() => { setSaved(true); store.saveProject({ type: "SEO", title: "Video optimization checklist", platform: "YouTube", score: scoreValue }); }}>
              {saved ? "Saved ✓" : "Save checklist"}
            </Button>
          </Card>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   TIKTOK GROWTH TOOL
   ═══════════════════════════════════════════════════════════ */
export function TikTokTool() {
  const store = useStore();
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [pack, setPack] = useState(null);
  const [country, setCountry] = useState("US");

  const generate = () => {
    const t = topic.trim() || "morning routine for energy";
    if (!store.spendCredits(1)) {
      store.toast("Daily credit limit reached — upgrade to Pro for unlimited generations", "error");
      return;
    }
    setLoading(true);
    store.pushHistory("TikTok Growth Tool", t);
    setTimeout(() => {
      const seo = genSeo({ topic: t, platform: "tiktok" });
      const r = rng("tt:" + t);
      setPack({
        hashtags: seo.hashtags.slice(0, 10),
        hooks: genHooks({ topic: t, type: "all", count: 4 }),
        times: genPostingTimes({ country, platform: "tiktok" }),
        trend: {
          stage: pickN(r, ["Early rise", "Peak viral", "Late majority", "Declining"], 1)[0],
          saturation: Math.floor(r() * 40 + 15),
          window: pickN(r, ["24–48 hours", "3–5 days", "1–2 weeks"], 1)[0],
          advice: pickN(r, [
            "Post 2 variants in the next 48 hours — the sound is climbing fast",
            "Add your niche spin; generic trend videos are saturating",
            "Use the trending sound at 60% volume with voiceover on top",
            "The trend peaked in the US — pivot to rising regions (ID, PH, BR)",
          ], 1)[0],
        },
      });
      setLoading(false);
    }, 950);
  };

  return (
    <div className="space-y-6">
      <ToolHeader
        eyebrow="TikTok Growth Tool"
        title="Engineer virality on TikTok"
        desc="Viral hashtag sets, trend-cycle analysis, high-converting hooks and optimal posting times — everything the TikTok algorithm rewards."
        icon={Music2}
        right={<Badge color="cyan" icon={Flame}>2.1B TikTok data points</Badge>}
      />

      <Card className="noise-card p-5">
        <div className="flex flex-wrap gap-3">
          <Input placeholder="e.g. healthy lunch ideas for work" value={topic} onChange={(e) => setTopic(e.target.value)} onKeyDown={(e) => e.key === "Enter" && generate()} className="max-w-md flex-1" />
          <Select value={country} onChange={(e) => setCountry(e.target.value)} className="w-48">
            {COUNTRIES.map((c) => <option key={c.id} value={c.id}>{c.flag} {c.label}</option>)}
          </Select>
          <Button size="lg" icon={Sparkles} onClick={generate} disabled={loading}>{loading ? "Analyzing TikTok data…" : "Generate growth pack"}</Button>
        </div>
      </Card>

      {loading ? (
        <GeneratingOverlay label="Scanning trending sounds, hashtags and posting patterns" />
      ) : !pack ? (
        <EmptyState icon={Music2} title="Your TikTok growth pack will appear here" desc="Hashtags, hooks, trend stage and the best times to post for your country." action={<Button icon={Sparkles} onClick={generate}>Generate TikTok pack</Button>} />
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card className="p-5">
            <PanelTitle icon={Hash} title="Viral hashtag set" subtitle="Balanced reach · niche · competition" />
            <div className="mt-3 flex flex-wrap gap-2">
              {pack.hashtags.map((h, i) => (
                <span key={h} className={cn("rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition hover:scale-105", i < 2 ? "bg-brand-gradient text-white" : i < 6 ? "bg-cyan-500/12 text-cyan-600 dark:text-cyan-300" : "bg-slate-500/10 text-slate-500 dark:text-slate-300")}>
                  {h}
                </span>
              ))}
            </div>
            <div className="mt-3 rounded-xl bg-slate-50/70 p-3 text-[11px] leading-relaxed text-slate-500 dark:bg-white/[0.02] dark:text-slate-400">
              <strong>3-tier strategy:</strong> 2 broad reach tags + 4 mid-tier niche tags + 4 micro community tags. Rotate the mix every video to avoid shadow-flagging.
            </div>
            <CopyButton text={pack.hashtags.join(" ")} className="mt-3" label="Copy hashtags" />
          </Card>

          <Card className="p-5">
            <PanelTitle icon={TrendingUp} title="Trend analysis" subtitle="Current cycle stage for your topic" />
            <div className="mt-3 grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-slate-200/80 p-3 text-center dark:border-white/[0.07]">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Stage</div>
                <div className="mt-1 text-[13px] font-extrabold text-slate-900 dark:text-white">{pack.trend.stage}</div>
              </div>
              <div className="rounded-xl border border-slate-200/80 p-3 text-center dark:border-white/[0.07]">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Saturation</div>
                <div className="mt-1 text-[13px] font-extrabold text-slate-900 dark:text-white">{pack.trend.saturation}%</div>
              </div>
              <div className="rounded-xl border border-slate-200/80 p-3 text-center dark:border-white/[0.07]">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Window</div>
                <div className="mt-1 text-[13px] font-extrabold text-slate-900 dark:text-white">{pack.trend.window}</div>
              </div>
            </div>
            <div className="mt-3 rounded-xl border border-amber-500/25 bg-amber-500/8 p-3.5">
              <p className="text-[12px] leading-relaxed text-slate-700 dark:text-slate-200">⚡ {pack.trend.advice}</p>
            </div>
          </Card>

          <Card className="p-5">
            <PanelTitle icon={Flame} title="Hook generator" subtitle="Built for TikTok's 1-second retention window" />
            <div className="mt-3 space-y-2.5">
              {pack.hooks.map((h, i) => (
                <div key={h.id} className="flex items-start justify-between gap-3 rounded-xl border border-slate-200/80 p-3 dark:border-white/[0.07]">
                  <div>
                    <Badge color="violet">{h.type}</Badge>
                    <p className="mt-1.5 text-[12.5px] font-semibold leading-relaxed text-slate-800 dark:text-slate-100">“{h.text}”</p>
                  </div>
                  <CopyButton text={h.text} />
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <PanelTitle icon={Clock} title="Best posting time" subtitle={`${country} · TikTok audience activity`} />
            <div className="mt-4 space-y-2.5">
              {pack.times.best.map((b) => (
                <div key={b.day} className="flex items-center justify-between rounded-xl border border-emerald-500/25 bg-emerald-500/8 p-3.5">
                  <div>
                    <div className="text-[12.5px] font-bold text-slate-900 dark:text-white">{b.day} · {b.time}</div>
                    <div className="text-[10.5px] text-slate-500 dark:text-slate-400">{b.note}</div>
                  </div>
                  <Badge color="emerald">{b.lift}</Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   INSTAGRAM REELS TOOLKIT
   ═══════════════════════════════════════════════════════════ */
const CAPTION_STYLES = ["Punchy & bold", "Story-driven", "Educational", "Aesthetic & minimal", "Humorous"];

export function InstagramTool() {
  const store = useStore();
  const [topic, setTopic] = useState("");
  const [style, setStyle] = useState("Punchy & bold");
  const [loading, setLoading] = useState(false);
  const [pack, setPack] = useState(null);

  const generate = () => {
    const t = topic.trim() || "building a personal brand";
    if (!store.spendCredits(1)) {
      store.toast("Daily credit limit reached — upgrade to Pro for unlimited generations", "error");
      return;
    }
    setLoading(true);
    store.pushHistory("Instagram Reels Kit", `${t} · ${style}`);
    setTimeout(() => {
      const r = rng("ig:" + t + style);
      const seo = genSeo({ topic: t, platform: "instagram" });
      setPack({
        captions: pickN(r, [
          `${t.charAt(0).toUpperCase() + t.slice(1)} — but make it the version nobody talks about. 🤍 Save this for later.\n.\n.\n#${t.replace(/\s+/g, "")}`,
          `POV: you finally understood ${t} 💡 Comment “YES” if this clicked.\n.\n.\n#${t.replace(/\s+/g, "")}`,
          `3 things I wish I knew about ${t} sooner 👇 (number 2 changed everything)\n.\n.\n#${t.replace(/\s+/g, "")}`,
          `This ${t} tip took me 2 years to learn. You get it in 30 seconds ⏱️✨\n.\n.\n#${t.replace(/\s+/g, "")}`,
          `Stop scrolling. If you care about ${t}, this is your sign 🌙\n.\n.\n#${t.replace(/\s+/g, "")}`,
        ], 3),
        smallTags: pickN(r, [`#${t.replace(/\s+/g, "")}tips`, "#creativelife", "#learnwithme", "#creatorlife", "#dailytips"], 5),
        midTags: pickN(r, ["#contentcreator", "#socialmediatips", "#reelsinstagram", "#growthmindset", "#creatoreconomy", "#businesstips"], 6),
        bigTags: pickN(r, ["#reels", "#explore", "#viral", "#trending", "#instagood"], 5),
        trends: pickN(r, [
          "Text-hook Reels (hook text visible in frame 1) are up +34% reach",
          "Carousels with 5–7 slides get the highest saves this week",
          "Collab posts with niche creators deliver +48% profile visits",
          "Behind-the-scenes Reels outperform polished edits by 2.1x",
          "Audio: 'soft launch your life' remix is climbing in lifestyle niches",
        ], 3),
        growth: pickN(r, [
          "Reply to every comment within 30 minutes — it doubles comment velocity",
          "Add 3–5 keywords to your caption's first line for SEO",
          "Use one CTA per Reel: save OR share OR comment — never all three",
          "Post your Reel to Stories with a poll to trigger the algorithm twice",
          "Keep a consistent 3-color visual palette — profile visits convert 31% better",
        ], 4),
      });
      setLoading(false);
    }, 950);
  };

  return (
    <div className="space-y-6">
      <ToolHeader
        eyebrow="Instagram Reels Toolkit"
        title="Grow faster on Instagram"
        desc="Reels captions, a smart 3-tier hashtag strategy, live trend discovery and growth suggestions tuned to the current Instagram algorithm."
        icon={Instagram}
        right={<Badge color="pink" icon={Sparkles}>Updated for 2026 algorithm</Badge>}
      />

      <Card className="noise-card p-5">
        <div className="flex flex-wrap items-end gap-3">
          <Field label="Reel topic" className="min-w-[260px] flex-1">
            <Input placeholder="e.g. solo travel tips for women" value={topic} onChange={(e) => setTopic(e.target.value)} onKeyDown={(e) => e.key === "Enter" && generate()} />
          </Field>
          <Field label="Caption style" className="w-52">
            <Select value={style} onChange={(e) => setStyle(e.target.value)}>
              {CAPTION_STYLES.map((s) => <option key={s} value={s}>{s}</option>)}
            </Select>
          </Field>
          <Button size="lg" icon={Sparkles} onClick={generate} disabled={loading}>{loading ? "Creating…" : "Generate Reels kit"}</Button>
        </div>
      </Card>

      {loading ? (
        <GeneratingOverlay label="Reading Instagram trend signals" />
      ) : !pack ? (
        <EmptyState icon={Instagram} title="Your Instagram Reels kit will appear here" desc="Captions, hashtag tiers, current trends and growth suggestions." action={<Button icon={Sparkles} onClick={generate}>Generate Reels kit</Button>} />
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card className="p-5">
            <PanelTitle icon={Sparkles} title="Caption generator" subtitle={`${style} style · optimized for saves`} />
            <div className="mt-3 space-y-2.5">
              {pack.captions.map((c, i) => (
                <div key={i} className="rounded-xl border border-slate-200/80 p-3.5 dark:border-white/[0.07]">
                  <div className="flex items-start justify-between gap-3">
                    <p className="whitespace-pre-line text-[12px] leading-relaxed text-slate-700 dark:text-slate-200">{c}</p>
                    <CopyButton text={c} />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <PanelTitle icon={Hash} title="3-tier hashtag strategy" subtitle="Reach + relevance + community" />
            <div className="mt-3 space-y-3">
              <div>
                <div className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-rose-500">🔥 Big reach (1M+ posts)</div>
                <div className="flex flex-wrap gap-1.5">{pack.bigTags.map((t) => <span key={t} className="rounded-full bg-rose-500/10 px-2.5 py-1 text-[11px] font-semibold text-rose-500">{t}</span>)}</div>
              </div>
              <div>
                <div className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-violet-500">⚡ Mid-tier (100K–1M)</div>
                <div className="flex flex-wrap gap-1.5">{pack.midTags.map((t) => <span key={t} className="rounded-full bg-violet-500/10 px-2.5 py-1 text-[11px] font-semibold text-violet-500">{t}</span>)}</div>
              </div>
              <div>
                <div className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-500">🎯 Niche community (&lt;100K)</div>
                <div className="flex flex-wrap gap-1.5">{pack.smallTags.map((t) => <span key={t} className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-500">{t}</span>)}</div>
              </div>
            </div>
            <CopyButton text={[...pack.bigTags, ...pack.midTags, ...pack.smallTags].join(" ")} className="mt-4" label="Copy all 16 hashtags" />
          </Card>

          <Card className="p-5">
            <PanelTitle icon={TrendingUp} title="Trend discovery" subtitle="What's working on Instagram right now" />
            <div className="mt-3 space-y-2.5">
              {pack.trends.map((t, i) => (
                <div key={i} className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 p-3 dark:border-white/[0.07]">
                  <Flame size={15} className="mt-0.5 shrink-0 text-orange-500" />
                  <p className="text-[12px] leading-relaxed text-slate-700 dark:text-slate-200">{t}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <PanelTitle icon={Target} title="Growth suggestions" subtitle="Actionable moves for this week" />
            <div className="mt-3 space-y-2.5">
              {pack.growth.map((g, i) => (
                <div key={i} className="flex items-start gap-2.5 rounded-xl border border-emerald-500/25 bg-emerald-500/8 p-3">
                  <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-500" />
                  <p className="text-[12px] leading-relaxed text-slate-700 dark:text-slate-200">{g}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
