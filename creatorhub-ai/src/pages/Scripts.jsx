import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ScrollText, Sparkles, Clock, Bookmark, Copy, Zap, Timer, Layers, ShieldCheck, Wand2,
} from "lucide-react";
import { useStore } from "../lib/store.jsx";
import {
  ToolHeader, Card, Badge, Button, Input, Field, Select, Tabs, CopyButton,
  GeneratingOverlay, EmptyState, PanelTitle, Progress, cn,
} from "../components/ui.jsx";
import { PLATFORMS } from "../lib/data.js";
import { genScript, SCRIPT_DURATIONS } from "../lib/generators.js";

const TONES = ["energetic", "storytelling", "educational", "cinematic", "humorous", "authoritative"];

export default function Scripts() {
  const store = useStore();
  const [topic, setTopic] = useState("");
  const [duration, setDuration] = useState("60s");
  const [tone, setTone] = useState("energetic");
  const [platform, setPlatform] = useState("youtube");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const generate = () => {
    const t = topic.trim() || "the hidden power of AI agents";
    if (!store.spendCredits(2)) {
      store.toast("Daily credit limit reached — upgrade to Pro for unlimited generations", "error");
      return;
    }
    setLoading(true);
    store.pushHistory("AI Script Generator", `${t} · ${duration}`);
    setTimeout(() => {
      setResult(genScript({ topic: t, duration, tone, platform }));
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <ToolHeader
        eyebrow="AI Script Generator"
        title="Full scripts engineered for retention"
        desc="From 30-second Shorts to 10-minute deep dives — get hooks, structured content, retention boosters and CTAs calibrated to your platform's algorithm."
        icon={ScrollText}
        right={
          <div className="flex items-center gap-2">
            <Badge color="violet" icon={Zap}>Retention-optimized</Badge>
            <Badge color="emerald" icon={ShieldCheck}>5 formats</Badge>
          </div>
        }
      />

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Controls */}
        <Card className="p-5 lg:col-span-1">
          <PanelTitle icon={Wand2} title="Script settings" subtitle="Tell the AI what to write" />
          <div className="mt-4 space-y-4">
            <Field label="Video topic" hint="Be specific for better results">
              <Input
                placeholder="e.g. how AI agents will replace 9-to-5 jobs"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && generate()}
              />
            </Field>
            <Field label="Script length">
              <Tabs
                tabs={[{ id: "30s", label: "30s" }, { id: "60s", label: "60s" }, { id: "3min", label: "3 min" }, { id: "5min", label: "5 min" }, { id: "10min", label: "10 min" }]}
                value={duration}
                onChange={setDuration}
              />
            </Field>
            <Field label="Tone">
              <Select value={tone} onChange={(e) => setTone(e.target.value)}>
                {TONES.map((t) => (
                  <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
                ))}
              </Select>
            </Field>
            <Field label="Platform">
              <Select value={platform} onChange={(e) => setPlatform(e.target.value)}>
                {PLATFORMS.map((p) => (
                  <option key={p.id} value={p.id}>{p.emoji} {p.label}</option>
                ))}
              </Select>
            </Field>
            <Button className="w-full" size="lg" icon={Sparkles} onClick={generate} disabled={loading}>
              {loading ? "Writing your script…" : "Generate script"}
            </Button>
            <div className="rounded-xl bg-brand-gradient-soft p-3 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
              <Zap size={12} className="mb-1 inline text-brand-500" />
              <strong> Pro tip:</strong> scripts with an open loop in the first 15 seconds retain up to 34% more viewers.
            </div>
          </div>
        </Card>

        {/* Output */}
        <div className="lg:col-span-2">
          {loading ? (
            <GeneratingOverlay label="Structuring hook, beats and retention spikes" />
          ) : !result ? (
            <EmptyState
              icon={ScrollText}
              title="Your production-ready script appears here"
              desc="Every script includes a hook, timestamped sections, retention boosters and a high-converting CTA."
              action={<Button icon={Sparkles} onClick={generate}>Generate a sample script</Button>}
            />
          ) : (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              {/* Header card */}
              <Card className="noise-card p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge color="violet">{result.duration}</Badge>
                      <Badge color="sky">{result.platform}</Badge>
                      <Badge color="slate">{result.tone}</Badge>
                      <Badge color="emerald" icon={Timer}>~{result.words} words</Badge>
                    </div>
                    <h2 className="mt-2.5 font-display text-[19px] font-bold text-slate-900 dark:text-white">{result.title}</h2>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      icon={Bookmark}
                      onClick={() => store.saveProject({ type: "Script", title: result.title, platform: result.platform, score: 88 })}
                    >
                      Save
                    </Button>
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-brand-500/25 bg-brand-gradient-soft p-4">
                  <div className="mb-1.5 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
                      <Zap size={12} /> The Hook (0:00 – 0:03)
                    </div>
                    <CopyButton text={result.hook} />
                  </div>
                  <p className="font-display text-[16px] font-semibold leading-relaxed text-slate-900 dark:text-white">
                    “{result.hook}”
                  </p>
                </div>
              </Card>

              {/* Sections */}
              <Card className="p-5">
                <PanelTitle icon={Layers} title="Script structure" subtitle="Timestamped beats with visual directions" />
                <div className="mt-4 space-y-3">
                  {result.sections.map((s, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06 }}
                      className="relative flex gap-3.5 rounded-xl border border-slate-200/80 p-3.5 dark:border-white/[0.07]"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-gradient text-[11px] font-bold text-white">
                        {i + 1}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[12.5px] font-bold text-slate-800 dark:text-slate-100">{s.name}</span>
                          <Badge color="slate">{s.range}</Badge>
                        </div>
                        <p className="mt-1 text-[12px] leading-relaxed text-slate-600 dark:text-slate-300">{s.body}</p>
                        <p className="mt-1.5 text-[10.5px] font-medium text-brand-600 dark:text-brand-300">🎬 {s.beat}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Card>

              {/* CTA + retention */}
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="p-5">
                  <PanelTitle icon={Sparkles} title="Call to action" accent="soft" />
                  <div className="mt-3 rounded-xl border border-emerald-500/25 bg-emerald-500/8 p-3.5">
                    <p className="text-[13px] font-medium leading-relaxed text-slate-800 dark:text-slate-100">“{result.cta}”</p>
                    <CopyButton text={result.cta} className="mt-2.5" />
                  </div>
                </Card>
                <Card className="p-5">
                  <PanelTitle icon={ShieldCheck} title="Retention boosters" accent="soft" />
                  <ul className="mt-3 space-y-2">
                    {result.retention.map((r, i) => (
                      <li key={i} className="flex items-start gap-2 text-[12px] leading-relaxed text-slate-600 dark:text-slate-300">
                        <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-[9px] font-bold text-emerald-600 dark:text-emerald-400">
                          ✓
                        </span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
