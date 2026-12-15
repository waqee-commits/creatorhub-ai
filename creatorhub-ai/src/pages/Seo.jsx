import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Search, Sparkles, Hash, Tags, KeyRound, Type, Image, Bookmark, Gauge, ListChecks,
} from "lucide-react";
import { useStore } from "../lib/store.jsx";
import {
  ToolHeader, Card, Badge, Button, Input, Field, Tabs, CopyButton, GeneratingOverlay,
  EmptyState, PanelTitle, GaugeRing, Progress, cn,
} from "../components/ui.jsx";
import { PLATFORMS } from "../lib/data.js";
import { genSeo } from "../lib/generators.js";

export default function Seo() {
  const store = useStore();
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState("youtube");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const generate = () => {
    const t = topic.trim() || "ai tools for content creators";
    if (!store.spendCredits(2)) {
      store.toast("Daily credit limit reached — upgrade to Pro for unlimited generations", "error");
      return;
    }
    setLoading(true);
    store.pushHistory("SEO Generator", `${t} · ${platform}`);
    setTimeout(() => {
      setResult(genSeo({ topic: t, platform }));
      setLoading(false);
    }, 950);
  };

  return (
    <div className="space-y-6">
      <ToolHeader
        eyebrow="SEO Generator"
        title="Rank higher on every platform"
        desc="Generate SEO titles, descriptions, hashtags, tags, keywords and thumbnail text tuned to YouTube, TikTok, Instagram and Facebook algorithms."
        icon={Search}
        right={<Badge color="emerald" icon={Gauge}>Avg. +41% discoverability</Badge>}
      />

      <Card className="p-5">
        <div className="grid gap-4 md:grid-cols-[1fr_auto]">
          <Field label="Video / post topic">
            <Input
              placeholder="e.g. passive income ideas for beginners"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && generate()}
            />
          </Field>
          <div className="flex items-end">
            <Button size="lg" icon={Sparkles} onClick={generate} disabled={loading}>
              {loading ? "Optimizing…" : "Generate SEO pack"}
            </Button>
          </div>
        </div>
        <div className="mt-4">
          <Tabs tabs={PLATFORMS.map((p) => ({ id: p.id, label: p.label, emoji: p.emoji }))} value={platform} onChange={setPlatform} />
        </div>
      </Card>

      {loading ? (
        <GeneratingOverlay label="Running keyword + competitor SEO analysis" />
      ) : !result ? (
        <EmptyState
          icon={Search}
          title="Your full SEO pack will appear here"
          desc="Titles, description, hashtags, tags, keywords and thumbnail text — optimized per platform."
          action={<Button icon={Sparkles} onClick={generate}>Generate SEO pack</Button>}
        />
      ) : (
        <div className="grid gap-4 lg:grid-cols-3">
          {/* Score + titles */}
          <div className="space-y-4 lg:col-span-2">
            <Card className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <PanelTitle icon={Type} title="SEO Titles" subtitle="Ranked by predicted CTR and search demand" />
                <div className="flex items-center gap-3">
                  <GaugeRing value={result.score} size={78} stroke={8} label="SEO score" color="#22d3ee" />
                  <Badge color={result.score >= 85 ? "emerald" : "amber"}>{result.score >= 85 ? "Excellent" : "Good"}</Badge>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                {result.titles.map((t, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-center gap-3 rounded-xl border border-slate-200/80 p-3 dark:border-white/[0.07]"
                  >
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-gradient-soft text-[11px] font-bold text-brand-600 dark:text-brand-300">
                      {i + 1}
                    </div>
                    <p className="flex-1 text-[12.5px] font-semibold leading-snug text-slate-800 dark:text-slate-100">{t}</p>
                    <Badge color={i === 0 ? "emerald" : "slate"}>{96 - i * 4} CTR</Badge>
                    <CopyButton text={t} />
                  </motion.div>
                ))}
              </div>
            </Card>

            <Card className="p-5">
              <PanelTitle icon={ListChecks} title="Description" subtitle="Keyword-rich with chapter structure" />
              <div className="mt-3 rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 dark:border-white/[0.07] dark:bg-white/[0.02]">
                <p className="whitespace-pre-line text-[12px] leading-relaxed text-slate-600 dark:text-slate-300">{result.description}</p>
                <CopyButton text={result.description} className="mt-3" />
              </div>
            </Card>

            <Card className="p-5">
              <PanelTitle icon={KeyRound} title="Keywords" subtitle="Volume, difficulty and competition analysis" />
              <div className="mt-3 overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-slate-200/80 text-[10px] uppercase tracking-wider text-slate-400 dark:border-white/[0.07]">
                      <th className="pb-2 font-bold">Keyword</th>
                      <th className="pb-2 font-bold">Volume</th>
                      <th className="pb-2 font-bold">Difficulty</th>
                      <th className="pb-2 font-bold">Trend</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.keywords.map((k, i) => (
                      <tr key={i} className="border-b border-slate-100 last:border-0 dark:border-white/[0.04]">
                        <td className="py-2.5 text-[12px] font-semibold text-slate-700 dark:text-slate-200">{k.keyword}</td>
                        <td className="py-2.5 text-[12px] text-slate-500 dark:text-slate-400">{k.volume}/mo</td>
                        <td className="py-2.5">
                          <div className="flex items-center gap-2">
                            <Progress value={k.difficulty} color={k.difficulty < 40 ? "emerald" : k.difficulty < 65 ? "amber" : "rose"} className="w-16" />
                            <span className="text-[11px] font-semibold text-slate-500">{k.difficulty}</span>
                          </div>
                        </td>
                        <td className="py-2.5 text-[12px]">
                          {k.trend === "up" ? <span className="text-emerald-500">▲ rising</span> : k.trend === "down" ? <span className="text-rose-500">▼ falling</span> : <span className="text-slate-400">— steady</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          {/* Side outputs */}
          <div className="space-y-4">
            <Card className="p-5">
              <PanelTitle icon={Hash} title="Hashtags" accent="soft" />
              <div className="mt-3 flex flex-wrap gap-1.5">
                {result.hashtags.map((h, i) => (
                  <span
                    key={i}
                    className={cn(
                      "cursor-default rounded-full px-2.5 py-1 text-[11px] font-semibold transition hover:scale-105",
                      i < 3 ? "bg-brand-gradient text-white" : "bg-brand-500/10 text-brand-600 dark:text-brand-300"
                    )}
                  >
                    {h}
                  </span>
                ))}
              </div>
              <CopyButton text={result.hashtags.join(" ")} className="mt-3" label="Copy all hashtags" />
            </Card>

            <Card className="p-5">
              <PanelTitle icon={Tags} title="Tags" accent="soft" />
              <div className="mt-3 flex flex-wrap gap-1.5">
                {result.tags.map((t, i) => (
                  <span key={i} className="rounded-md border border-slate-200/80 bg-slate-50/70 px-2 py-1 text-[10.5px] font-medium text-slate-600 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-slate-300">
                    {t}
                  </span>
                ))}
              </div>
              <CopyButton text={result.tags.join(", ")} className="mt-3" label="Copy all tags" />
            </Card>

            <Card className="p-5">
              <PanelTitle icon={Image} title="Thumbnail text" accent="soft" />
              <div className="mt-3 space-y-2">
                {result.thumbText.map((t, i) => (
                  <div key={i} className="flex items-center justify-between rounded-xl border border-slate-200/80 p-2.5 dark:border-white/[0.07]">
                    <p className="font-display text-[12px] font-extrabold tracking-wide text-slate-800 dark:text-slate-100">{t}</p>
                    <CopyButton text={t} />
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
