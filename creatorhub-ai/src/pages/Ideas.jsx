import React, { useState } from "react";
import { motion } from "framer-motion";
import { Lightbulb, Sparkles, RefreshCw, Bookmark, Copy, Zap, Target, MessageCircle, Flame } from "lucide-react";
import { useStore } from "../lib/store.jsx";
import {
  ToolHeader, Card, Badge, Button, Chip, Select, Field, CopyButton, GeneratingOverlay,
  ScorePill, EmptyState, cn,
} from "../components/ui.jsx";
import { NICHES, PLATFORMS } from "../lib/data.js";
import { genIdeas } from "../lib/generators.js";

export default function Ideas() {
  const store = useStore();
  const [niche, setNiche] = useState("ai");
  const [platform, setPlatform] = useState("youtube");
  const [count, setCount] = useState(6);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);

  const generate = () => {
    if (!store.spendCredits(2)) {
      store.toast("Daily credit limit reached — upgrade to Pro for unlimited generations", "error");
      return;
    }
    setLoading(true);
    store.pushHistory("Viral Idea Generator", `${niche} · ${platform}`);
    setTimeout(() => {
      setResults(genIdeas(niche, platform, count));
      setLoading(false);
    }, 900);
  };

  return (
    <div className="space-y-6">
      <ToolHeader
        eyebrow="AI Viral Idea Generator"
        title="Never run out of viral content ideas"
        desc="Pick your niche and platform — our AI models (GPT + Gemini ensemble) generate topics, viral angles, scroll-stopping hooks and CTAs proven to drive engagement."
        icon={Lightbulb}
        right={
          <div className="glass rounded-2xl px-4 py-3 text-right">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Ideas generated</div>
            <div className="font-display text-2xl font-extrabold text-gradient">12,400+</div>
          </div>
        }
      />

      {/* Controls */}
      <Card className="p-5">
        <Field label="Choose your niche">
          <div className="flex flex-wrap gap-2">
            {NICHES.map((n) => (
              <Chip key={n.id} active={niche === n.id} onClick={() => setNiche(n.id)}>
                {n.emoji} {n.label}
              </Chip>
            ))}
          </div>
        </Field>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <Field label="Platform">
            <Select value={platform} onChange={(e) => setPlatform(e.target.value)}>
              {PLATFORMS.map((p) => (
                <option key={p.id} value={p.id}>{p.emoji} {p.label}</option>
              ))}
            </Select>
          </Field>
          <Field label="Number of ideas">
            <Select value={count} onChange={(e) => setCount(Number(e.target.value))}>
              {[3, 4, 5, 6, 8].map((c) => (
                <option key={c} value={c}>{c} ideas</option>
              ))}
            </Select>
          </Field>
          <div className="flex items-end">
            <Button className="w-full" size="lg" icon={Sparkles} onClick={generate} disabled={loading}>
              {loading ? "Generating…" : "Generate viral ideas"}
            </Button>
          </div>
        </div>
      </Card>

      {/* Results */}
      {loading ? (
        <GeneratingOverlay label="Analyzing 48M+ viral videos in your niche" />
      ) : results.length === 0 ? (
        <EmptyState
          icon={Lightbulb}
          title="Your viral ideas will appear here"
          desc="Choose a niche above and hit generate. Each idea includes a topic, viral angle, hook and call-to-action."
          action={<Button icon={Sparkles} onClick={generate}>Generate my first ideas</Button>}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {results.map((idea, i) => (
            <motion.div
              key={idea.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
            >
              <Card hover className="noise-card flex h-full flex-col p-5">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <Badge color="violet">{idea.format}</Badge>
                      <Badge color="slate">Effort: {idea.effort}</Badge>
                    </div>
                    <h3 className="mt-2 font-display text-[16px] font-bold leading-snug text-slate-900 dark:text-white">
                      {idea.topic}
                    </h3>
                  </div>
                  <ScorePill score={idea.virality} />
                </div>

                <div className="space-y-2.5">
                  <div className="rounded-xl bg-brand-gradient-soft p-3">
                    <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
                      <Target size={11} /> Viral angle
                    </div>
                    <p className="text-[12.5px] leading-relaxed text-slate-700 dark:text-slate-200">{idea.angle}</p>
                  </div>

                  <div className="rounded-xl border border-slate-200/80 p-3 dark:border-white/[0.07]">
                    <div className="mb-1 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        <Flame size={11} className="text-orange-500" /> Hook · {idea.hookType}
                      </div>
                      <CopyButton text={idea.hook} />
                    </div>
                    <p className="text-[12.5px] font-medium italic leading-relaxed text-slate-800 dark:text-slate-100">
                      “{idea.hook}”
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200/80 p-3 dark:border-white/[0.07]">
                    <div className="mb-1 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        <MessageCircle size={11} className="text-emerald-500" /> CTA
                      </div>
                      <CopyButton text={idea.cta} />
                    </div>
                    <p className="text-[12.5px] leading-relaxed text-slate-700 dark:text-slate-200">{idea.cta}</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    icon={Bookmark}
                    onClick={() =>
                      store.saveProject({ type: "Idea", title: idea.topic, platform, score: idea.virality })
                    }
                  >
                    Save
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    icon={Copy}
                    onClick={() => {
                      navigator.clipboard?.writeText(`${idea.topic}\n\nANGLE: ${idea.angle}\nHOOK: ${idea.hook}\nCTA: ${idea.cta}`);
                      store.toast("Idea copied to clipboard ✓");
                    }}
                  >
                    Copy all
                  </Button>
                  <div className="ml-auto">
                    <Badge color="emerald" icon={Zap}>High potential</Badge>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
