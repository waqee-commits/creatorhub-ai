import React, { useState } from "react";
import { motion } from "framer-motion";
import { Magnet, Sparkles, Copy, Bookmark, Zap, Flame, BookOpen, GraduationCap, Rocket, Eye } from "lucide-react";
import { useStore } from "../lib/store.jsx";
import {
  ToolHeader, Card, Badge, Button, Input, Field, Chip, GeneratingOverlay, EmptyState, Progress, cn,
} from "../components/ui.jsx";
import { genHooks } from "../lib/generators.js";

const HOOK_TYPES = [
  { id: "curiosity", label: "Curiosity", icon: Eye, color: "violet", desc: "Information gaps viewers must close" },
  { id: "story", label: "Story", icon: BookOpen, color: "sky", desc: "Narrative tension from line one" },
  { id: "shock", label: "Shock", icon: Flame, color: "rose", desc: "Pattern interrupts that stop scrolls" },
  { id: "educational", label: "Educational", icon: GraduationCap, color: "emerald", desc: "Authority-building openers" },
  { id: "viral", label: "Viral", icon: Rocket, color: "amber", desc: "Trend-riding momentum hooks" },
  { id: "all", label: "All types", icon: Sparkles, color: "indigo", desc: "Mix of every hook psychology" },
];

export default function Hooks() {
  const store = useStore();
  const [topic, setTopic] = useState("");
  const [type, setType] = useState("curiosity");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);

  const generate = () => {
    const t = topic.trim() || "growing on youtube in 2026";
    if (!store.spendCredits(1)) {
      store.toast("Daily credit limit reached — upgrade to Pro for unlimited generations", "error");
      return;
    }
    setLoading(true);
    store.pushHistory("AI Hook Generator", `${t} · ${type}`);
    setTimeout(() => {
      setResults(genHooks({ topic: t, type, count: type === "all" ? 10 : 5 }));
      setLoading(false);
    }, 850);
  };

  return (
    <div className="space-y-6">
      <ToolHeader
        eyebrow="AI Hook Generator"
        title="Hooks that stop the scroll in 3 seconds"
        desc="The first line decides 80% of your success. Generate curiosity, story, shock, educational and viral hooks engineered for your exact topic."
        icon={Magnet}
        right={<Badge color="rose" icon={Flame}>Used in 2.1M+ videos</Badge>}
      />

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-1">
          <Field label="Your topic">
            <Input
              placeholder="e.g. saving money in your 20s"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && generate()}
            />
          </Field>
          <div className="mt-4">
            <div className="mb-2 text-[11.5px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Hook psychology</div>
            <div className="space-y-2">
              {HOOK_TYPES.map((h) => (
                <button
                  key={h.id}
                  onClick={() => setType(h.id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl border p-3 text-left transition",
                    type === h.id
                      ? "border-brand-500/60 bg-brand-500/10 shadow-md shadow-brand-500/10"
                      : "border-slate-200/80 hover:border-brand-300 dark:border-white/[0.07] dark:hover:border-brand-500/30"
                  )}
                >
                  <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl", type === h.id ? "bg-brand-gradient text-white" : "bg-slate-100 text-slate-400 dark:bg-white/[0.06] dark:text-slate-400")}>
                    <h.icon size={16} />
                  </div>
                  <div>
                    <div className="text-[12.5px] font-bold text-slate-800 dark:text-slate-100">{h.label}</div>
                    <div className="text-[10.5px] text-slate-500 dark:text-slate-400">{h.desc}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
          <Button className="mt-4 w-full" size="lg" icon={Sparkles} onClick={generate} disabled={loading}>
            {loading ? "Writing hooks…" : "Generate hooks"}
          </Button>
        </Card>

        <div className="lg:col-span-2">
          {loading ? (
            <GeneratingOverlay label="Applying 12 psychological hook frameworks" />
          ) : results.length === 0 ? (
            <EmptyState
              icon={Magnet}
              title="Scroll-stopping hooks will appear here"
              desc="Each hook is scored for emotional strength and pattern-interrupt power."
              action={<Button icon={Sparkles} onClick={generate}>Generate hooks now</Button>}
            />
          ) : (
            <div className="space-y-3">
              {results.map((h, i) => (
                <motion.div
                  key={h.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.35 }}
                >
                  <Card hover className="p-4">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-lg shadow-brand-600/25">
                        <span className="text-[13px] font-extrabold">{i + 1}</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge color="violet">{h.type}</Badge>
                          <Badge color="slate">{h.length} words</Badge>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400">Strength</span>
                            <Progress value={h.strength} color={h.strength >= 85 ? "emerald" : h.strength >= 70 ? "brand" : "amber"} className="w-20" />
                            <span className="text-[10px] font-bold text-slate-500">{h.strength}</span>
                          </div>
                        </div>
                        <p className="mt-2 font-display text-[15px] font-semibold leading-relaxed text-slate-900 dark:text-white">
                          “{h.text}”
                        </p>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <CopyButton text={h.text} />
                        <button
                          onClick={() => store.saveProject({ type: "Hooks", title: h.text.slice(0, 40) + "…", platform: "multi", score: h.strength })}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-500 transition hover:border-brand-400 hover:text-brand-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300"
                        >
                          <Bookmark size={12} /> Save
                        </button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
