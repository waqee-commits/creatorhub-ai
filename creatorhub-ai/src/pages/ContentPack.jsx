import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Package, Sparkles, Type, Hash, KeyRound, ScrollText, Image, Clock, Bookmark, Zap, Layers, CheckCircle2,
} from "lucide-react";
import { useStore } from "../lib/store.jsx";
import {
  ToolHeader, Card, Badge, Button, Input, Field, Select, Tabs, CopyButton, GeneratingOverlay,
  EmptyState, PanelTitle, GaugeRing, cn,
} from "../components/ui.jsx";
import { PLATFORMS, NICHES } from "../lib/data.js";
import { genContentPack } from "../lib/generators.js";

const STEPS = ["Analyzing topic", "Mining trending keywords", "Writing viral title + hook", "Building SEO pack", "Structuring script", "Scoring output"];

export default function ContentPack() {
  const store = useStore();
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState("youtube");
  const [niche, setNiche] = useState("ai");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);
  const [result, setResult] = useState(null);

  const generate = () => {
    const t = topic.trim() || "how ai agents will change work forever";
    if (!store.spendCredits(3)) {
      store.toast("Daily credit limit reached — upgrade to Pro for unlimited generations", "error");
      return;
    }
    setLoading(true);
    setStep(0);
    store.pushHistory("Content Pack Generator", t);
    const interval = setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 320);
    setTimeout(() => {
      clearInterval(interval);
      setResult(genContentPack({ topic: t, platform, niche }));
      setLoading(false);
    }, 2100);
  };

  return (
    <div className="space-y-6">
      <ToolHeader
        eyebrow="AI Content Pack Generator · Flagship"
        title="One topic. Your entire content kit."
        desc="The fastest way from idea to publish-ready: viral title, SEO description, hashtags, tags, keywords, hook, full script, thumbnail text and the best time to post — in a single generation."
        icon={Package}
        right={
          <div className="flex flex-col items-end gap-1.5">
            <Badge color="amber" icon={Zap}>Costs 3 credits</Badge>
            <Badge color="emerald">Replaces 6 separate tools</Badge>
          </div>
        }
      />

      <Card className="noise-card relative overflow-hidden p-6">
        <div className="mesh-glow pointer-events-none absolute inset-0" />
        <div className="relative grid gap-4 md:grid-cols-[1.5fr_1fr_1fr_auto]">
          <Field label="Enter one topic" hint="We handle the rest">
            <Input
              placeholder="e.g. the psychology of money habits"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && generate()}
              className="h-[46px] text-[15px]"
            />
          </Field>
          <Field label="Niche">
            <Select value={niche} onChange={(e) => setNiche(e.target.value)} className="h-[46px]">
              {NICHES.map((n) => (
                <option key={n.id} value={n.id}>{n.emoji} {n.label}</option>
              ))}
            </Select>
          </Field>
          <Field label="Platform">
            <Select value={platform} onChange={(e) => setPlatform(e.target.value)} className="h-[46px]">
              {PLATFORMS.map((p) => (
                <option key={p.id} value={p.id}>{p.emoji} {p.label}</option>
              ))}
            </Select>
          </Field>
          <div className="flex items-end">
            <Button size="lg" icon={Sparkles} onClick={generate} disabled={loading} className="h-[46px] px-7">
              {loading ? "Generating…" : "Generate full pack"}
            </Button>
          </div>
        </div>
      </Card>

      {loading ? (
        <Card className="p-8">
          <div className="mx-auto max-w-md">
            <div className="mb-6 flex items-center justify-center gap-3">
              <div className="h-12 w-12 animate-spin-slow rounded-2xl bg-brand-gradient" />
            </div>
            <div className="space-y-2.5">
              {STEPS.map((s, i) => (
                <div key={s} className={cn("flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-[13px] transition-all", i <= step ? "bg-brand-500/10 text-slate-800 dark:text-white" : "text-slate-400")}>
                  {i < step ? (
                    <CheckCircle2 size={16} className="text-emerald-500" />
                  ) : i === step ? (
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
                  ) : (
                    <div className="h-4 w-4 rounded-full border-2 border-slate-200 dark:border-white/10" />
                  )}
                  {s}
                </div>
              ))}
            </div>
          </div>
        </Card>
      ) : !result ? (
        <EmptyState
          icon={Package}
          title="Your complete content pack will appear here"
          desc="Title, description, hashtags, tags, keywords, hook, script, thumbnail text and posting time — all from one topic."
          action={<Button size="lg" icon={Sparkles} onClick={generate}>Generate a sample pack</Button>}
        />
      ) : (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          {/* Summary strip */}
          <Card className="noise-card p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge color="violet" icon={Package}>Content Pack</Badge>
                  <Badge color="sky">{result.platform}</Badge>
                  <Badge color="slate">{result.topic}</Badge>
                </div>
                <h2 className="mt-2.5 max-w-3xl font-display text-[21px] font-extrabold leading-snug text-slate-900 dark:text-white">
                  {result.title}
                </h2>
                <div className="mt-2 flex flex-wrap gap-2">
                  {result.altTitles.map((t, i) => (
                    <span key={i} className="text-[11.5px] text-slate-400">Alt: {t}</span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-4">
                <GaugeRing value={result.score} size={86} stroke={9} label="Pack score" color="#22d3ee" />
                <div className="flex flex-col gap-2">
                  <Button size="sm" icon={Bookmark} onClick={() => store.saveProject({ type: "Content Pack", title: result.title, platform: result.platform, score: result.score })}>
                    Save pack
                  </Button>
                  <Button size="sm" variant="outline" icon={Copy} onClick={() => { navigator.clipboard?.writeText(JSON.stringify(result, null, 2)); store.toast("Full pack copied ✓"); }}>
                    Copy everything
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          <div className="grid gap-4 lg:grid-cols-2">
            {/* Hook */}
            <Card className="p-5">
              <PanelTitle icon={Zap} title="Viral hook" subtitle="Your first 3 seconds" />
              <div className="mt-3 rounded-xl border border-brand-500/25 bg-brand-gradient-soft p-4">
                <p className="font-display text-[15px] font-semibold leading-relaxed text-slate-900 dark:text-white">“{result.hook}”</p>
                <CopyButton text={result.hook} className="mt-2.5" />
              </div>
            </Card>

            {/* Posting time */}
            <Card className="p-5">
              <PanelTitle icon={Clock} title="Recommended posting time" subtitle="Based on audience activity" />
              <div className="mt-3 flex items-center gap-4 rounded-xl border border-emerald-500/25 bg-emerald-500/8 p-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500 text-white">
                  <Clock size={19} />
                </div>
                <div>
                  <div className="font-display text-[15px] font-bold text-slate-900 dark:text-white">{result.postingTime.day} · {result.postingTime.time}</div>
                  <div className="text-[11.5px] text-emerald-600 dark:text-emerald-400">{result.postingTime.lift} · {result.postingTime.note}</div>
                </div>
              </div>
            </Card>

            {/* Description */}
            <Card className="p-5">
              <PanelTitle icon={Type} title="SEO description" accent="soft" />
              <div className="mt-3 rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5 dark:border-white/[0.07] dark:bg-white/[0.02]">
                <p className="max-h-40 overflow-y-auto whitespace-pre-line text-[11.5px] leading-relaxed text-slate-600 dark:text-slate-300">{result.description}</p>
                <CopyButton text={result.description} className="mt-2.5" />
              </div>
            </Card>

            {/* Thumbnail text */}
            <Card className="p-5">
              <PanelTitle icon={Image} title="Thumbnail text" accent="soft" />
              <div className="mt-3 space-y-2">
                {result.thumbText.map((t, i) => (
                  <div key={i} className="flex items-center justify-between rounded-xl border border-slate-200/80 p-2.5 dark:border-white/[0.07]">
                    <p className="font-display text-[13px] font-extrabold tracking-wide text-slate-800 dark:text-slate-100">{t}</p>
                    <CopyButton text={t} />
                  </div>
                ))}
              </div>
            </Card>

            {/* Hashtags + tags */}
            <Card className="p-5">
              <PanelTitle icon={Hash} title="Hashtags & tags" accent="soft" />
              <div className="mt-3 flex flex-wrap gap-1.5">
                {result.hashtags.slice(0, 8).map((h, i) => (
                  <span key={i} className={cn("rounded-full px-2.5 py-1 text-[11px] font-semibold", i < 3 ? "bg-brand-gradient text-white" : "bg-brand-500/10 text-brand-600 dark:text-brand-300")}>{h}</span>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {result.tags.slice(0, 10).map((t, i) => (
                  <span key={i} className="rounded-md border border-slate-200/80 bg-slate-50/70 px-2 py-1 text-[10.5px] text-slate-600 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-slate-300">{t}</span>
                ))}
              </div>
              <CopyButton text={[...result.hashtags, ...result.tags].join(" ")} className="mt-3" label="Copy all" />
            </Card>

            {/* Keywords */}
            <Card className="p-5">
              <PanelTitle icon={KeyRound} title="Target keywords" accent="soft" />
              <div className="mt-3 space-y-2">
                {result.keywords.map((k, i) => (
                  <div key={i} className="flex items-center justify-between rounded-xl border border-slate-200/80 px-3 py-2 dark:border-white/[0.07]">
                    <span className="text-[12px] font-semibold text-slate-700 dark:text-slate-200">{k.keyword}</span>
                    <div className="flex items-center gap-2">
                      <Badge color="slate">{k.volume}/mo</Badge>
                      <Badge color={k.difficulty < 45 ? "emerald" : "amber"}>KD {k.difficulty}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Script */}
          <Card className="p-5">
            <PanelTitle
              icon={ScrollText}
              title="60-second script"
              subtitle={`${result.script.words} words · retention-optimized`}
              action={<CopyButton text={result.script.sections.map((s) => `${s.name}: ${s.body}`).join("\n")} label="Copy script" />}
            />
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-brand-500/25 bg-brand-gradient-soft p-4">
                <div className="text-[10px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">Hook</div>
                <p className="mt-1 text-[13px] font-semibold leading-relaxed text-slate-900 dark:text-white">{result.script.hook}</p>
              </div>
              <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/8 p-4">
                <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">CTA</div>
                <p className="mt-1 text-[13px] font-semibold leading-relaxed text-slate-900 dark:text-white">{result.script.cta}</p>
              </div>
            </div>
            <div className="mt-3 space-y-2">
              {result.script.sections.map((s, i) => (
                <div key={i} className="flex items-start gap-3 rounded-xl border border-slate-200/80 p-3 dark:border-white/[0.07]">
                  <Badge color="violet">{s.range}</Badge>
                  <div>
                    <div className="text-[12px] font-bold text-slate-800 dark:text-slate-100">{s.name}</div>
                    <div className="text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">{s.body}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
