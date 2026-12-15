import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Users, Sparkles, Search, Eye, ThumbsUp, MessageSquare, Upload, Clock, Target,
  TrendingUp, ShieldCheck, AlertTriangle, BarChart3, Hash,
} from "lucide-react";
import { useStore } from "../lib/store.jsx";
import {
  ToolHeader, Card, Badge, Button, Input, Field, Tabs, GeneratingOverlay, EmptyState,
  PanelTitle, GaugeRing, BarChart, Progress, cn,
} from "../components/ui.jsx";
import { genCompetitor } from "../lib/generators.js";

const INPUT_MODES = [
  { id: "channel", label: "Channel name", placeholder: "e.g. MrBeast, Huberman Lab" },
  { id: "video", label: "Video URL", placeholder: "https://youtube.com/watch?v=…" },
  { id: "profile", label: "Profile URL", placeholder: "https://tiktok.com/@creator" },
];

export default function Competitor() {
  const store = useStore();
  const [mode, setMode] = useState("channel");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const analyze = () => {
    const value = input.trim() || "Ali Abdaal";
    if (!store.spendCredits(2)) {
      store.toast("Daily credit limit reached — upgrade to Pro for unlimited generations", "error");
      return;
    }
    setLoading(true);
    store.pushHistory("Competitor Analyzer", value);
    setTimeout(() => {
      setResult(genCompetitor(value));
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      <ToolHeader
        eyebrow="Competitor Analyzer"
        title="Reverse-engineer any creator's strategy"
        desc="Drop in a channel name, video URL or profile URL. Get their best content, posting rhythm, keyword strategy, engagement patterns and content playbook."
        icon={Users}
        right={<Badge color="violet" icon={ShieldCheck}>Works on 6 platforms</Badge>}
      />

      <Card className="noise-card p-5">
        <Tabs tabs={INPUT_MODES.map((m) => ({ id: m.id, label: m.label }))} value={mode} onChange={setMode} />
        <div className="mt-4 flex flex-wrap gap-3">
          <div className="relative min-w-[260px] flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <Input
              placeholder={INPUT_MODES.find((m) => m.id === mode).placeholder}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && analyze()}
              className="pl-10"
            />
          </div>
          <Button size="lg" icon={Sparkles} onClick={analyze} disabled={loading}>
            {loading ? "Analyzing competitor…" : "Analyze competitor"}
          </Button>
        </div>
      </Card>

      {loading ? (
        <GeneratingOverlay label="Fetching channel data + engagement signals" />
      ) : !result ? (
        <EmptyState
          icon={Users}
          title="Full competitor breakdown will appear here"
          desc="Best performing content, posting frequency, popular keywords, engagement analysis and their content strategy."
          action={<Button icon={Sparkles} onClick={analyze}>Analyze a sample competitor</Button>}
        />
      ) : (
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
          {/* Header */}
          <Card className="noise-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-5">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-gradient text-[28px] shadow-lg shadow-brand-600/30">
                  {result.avatar}
                </div>
                <div>
                  <h2 className="font-display text-[21px] font-extrabold text-slate-900 dark:text-white">{result.name}</h2>
                  <p className="text-[12.5px] text-slate-400">{result.handle} · {result.videos} videos · {result.uploadFreq}</p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {result.strengths.map((s) => <Badge key={s} color="emerald">Strong: {s}</Badge>)}
                    {result.weaknesses.map((s) => <Badge key={s} color="rose">Weak: {s}</Badge>)}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                {[
                  ["Subscribers", result.subs],
                  ["Total views", result.totalViews],
                  ["Avg views", result.avgViews],
                  ["Engagement", result.engagement],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-2xl border border-slate-200/80 px-5 py-3 text-center dark:border-white/[0.07]">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{k}</div>
                    <div className="mt-1 font-display text-[19px] font-extrabold text-slate-900 dark:text-white">{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <div className="grid gap-5 lg:grid-cols-3">
            {/* Top videos */}
            <Card className="p-5 lg:col-span-2">
              <PanelTitle icon={TrendingUp} title="Best performing content" subtitle="Sorted by engagement rate" />
              <div className="mt-4 space-y-2.5">
                {result.topVideos.map((v, i) => (
                  <motion.div
                    key={v.title}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200/80 p-3.5 dark:border-white/[0.07]"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-[12px] font-extrabold text-white">
                      #{i + 1}
                    </div>
                    <div className="min-w-[180px] flex-1">
                      <p className="text-[12.5px] font-semibold leading-snug text-slate-800 dark:text-slate-100">{v.title}</p>
                      <div className="mt-1 flex flex-wrap items-center gap-3 text-[10.5px] text-slate-400">
                        <span className="flex items-center gap-1"><Eye size={11} /> {v.views}</span>
                        <span className="flex items-center gap-1"><ThumbsUp size={11} /> {v.likes}</span>
                        <span className="flex items-center gap-1"><MessageSquare size={11} /> {v.comments}</span>
                        <span>{v.age}</span>
                      </div>
                    </div>
                    <div className="w-28">
                      <div className="mb-1 text-right text-[10.5px] font-bold text-slate-500">{v.engagement} engagement</div>
                      <Progress value={v.score} color={v.score > 85 ? "emerald" : "brand"} />
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>

            {/* Growth chart */}
            <Card className="p-5">
              <PanelTitle icon={BarChart3} title="Growth trajectory" subtitle="Last 12 weeks (relative)" />
              <div className="mt-4">
                <BarChart data={result.growth} labels={["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10", "W11", "W12"]} height={150} highlightIndex={11} />
              </div>
              <div className="mt-4 space-y-2.5">
                <div className="rounded-xl border border-slate-200/80 p-3 dark:border-white/[0.07]">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Best upload window</div>
                  <div className="mt-1 text-[13px] font-bold text-slate-900 dark:text-white">{result.bestDay} · {result.bestTime}</div>
                </div>
                <div className="rounded-xl border border-brand-500/25 bg-brand-gradient-soft p-3">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">Signature hook style</div>
                  <div className="mt-1 text-[13px] font-bold text-slate-900 dark:text-white">{result.hookStyle}</div>
                </div>
              </div>
            </Card>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {/* Keywords */}
            <Card className="p-5">
              <PanelTitle icon={Hash} title="Popular keywords" subtitle="What their content ranks and speaks about" />
              <div className="mt-4 flex flex-wrap gap-2">
                {result.keywords.map((k) => (
                  <span
                    key={k.keyword}
                    className="rounded-full border border-slate-200/80 px-3 py-1.5 text-[11.5px] font-semibold text-slate-600 transition hover:scale-105 hover:border-brand-400 dark:border-white/[0.07] dark:text-slate-300"
                    style={{ opacity: 0.55 + (k.weight / 100) * 0.45 }}
                  >
                    {k.keyword}
                  </span>
                ))}
              </div>
            </Card>

            {/* Strategy */}
            <Card className="p-5">
              <PanelTitle icon={Target} title="Content strategy breakdown" subtitle="The playbook behind their growth" />
              <div className="mt-4 space-y-2.5">
                {result.strategy.map((s, i) => (
                  <div key={i} className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 p-3 dark:border-white/[0.07]">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-brand-gradient text-[10px] font-bold text-white">
                      {i + 1}
                    </div>
                    <p className="text-[12px] leading-relaxed text-slate-700 dark:text-slate-200">{s}</p>
                  </div>
                ))}
              </div>
              <Button className="mt-4 w-full" icon={Sparkles} onClick={() => { store.toast("Counter-strategy added to your dashboard ✓"); store.saveProject({ type: "Competitor", title: `${result.name} — strategy breakdown`, platform: "multi", score: 86 }); }}>
                Save counter-strategy to my projects
              </Button>
            </Card>
          </div>
        </motion.div>
      )}
    </div>
  );
}
