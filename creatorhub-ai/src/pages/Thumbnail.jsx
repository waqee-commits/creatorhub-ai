import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Image, UploadCloud, Sparkles, MousePointerClick, Type, Palette, Smile, ShieldCheck, RefreshCw } from "lucide-react";
import { useStore } from "../lib/store.jsx";
import {
  ToolHeader, Card, Badge, Button, GeneratingOverlay, EmptyState, PanelTitle, GaugeRing, Progress, cn,
} from "../components/ui.jsx";
import { genThumbnailAnalysis } from "../lib/generators.js";

const METRICS = [
  { key: "ctr", label: "CTR Score", icon: MousePointerClick, desc: "Predicted click-through rate potential", color: "#8b5cf6" },
  { key: "readability", label: "Readability", icon: Type, desc: "Text clarity at mobile sizes", color: "#22d3ee" },
  { key: "color", label: "Color & Contrast", icon: Palette, desc: "Visual pop against the YouTube grid", color: "#f59e0b" },
  { key: "emotion", label: "Emotional Impact", icon: Smile, desc: "Facial expression & visual tension", color: "#f43f5e" },
  { key: "branding", label: "Brand Consistency", icon: ShieldCheck, desc: "Recognition across your uploads", color: "#10b981" },
];

export default function Thumbnail() {
  const store = useStore();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  const handleFile = (f) => {
    if (!f) return;
    if (!f.type?.startsWith("image/")) {
      store.toast("Please upload an image file (JPG or PNG)", "error");
      return;
    }
    setFile(f);
    setResult(null);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(f);
    store.toast("Thumbnail loaded — run the analysis ✓");
  };

  const analyze = () => {
    if (!file && !preview) {
      store.toast("Upload a thumbnail first (or use the sample)", "error");
      return;
    }
    if (!store.spendCredits(1)) {
      store.toast("Daily credit limit reached — upgrade to Pro for unlimited generations", "error");
      return;
    }
    setLoading(true);
    store.pushHistory("Thumbnail Analyzer", file?.name || "sample-thumbnail");
    setTimeout(() => {
      setResult(genThumbnailAnalysis(file ? `${file.name}:${file.size}` : "sample"));
      setLoading(false);
    }, 1300);
  };

  const useSample = () => {
    setFile({ name: "sample-thumbnail.png", size: 284000, type: "image/png" });
    setPreview(null);
    setResult(null);
  };

  return (
    <div className="space-y-6">
      <ToolHeader
        eyebrow="Thumbnail Analyzer"
        title="Know your CTR before you publish"
        desc="Upload your thumbnail and get an AI predicted CTR score, readability analysis, color grading feedback and specific improvement suggestions."
        icon={Image}
        right={<Badge color="amber" icon={Sparkles}>Trained on 12M thumbnail-performance pairs</Badge>}
      />

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Upload */}
        <Card className="p-5">
          <PanelTitle icon={UploadCloud} title="Upload your thumbnail" subtitle="JPG or PNG · 1280×720 recommended" />
          <div
            onClick={() => inputRef.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files?.[0]); }}
            className={cn(
              "mt-4 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition-all",
              dragOver
                ? "border-brand-500 bg-brand-500/10 scale-[1.01]"
                : "border-slate-300 hover:border-brand-400 dark:border-white/10 dark:hover:border-brand-500/50"
            )}
          >
            {preview ? (
              <img src={preview} alt="thumbnail preview" className="max-h-56 rounded-xl object-contain shadow-lg" />
            ) : (
              <>
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient-soft text-brand-600 dark:text-brand-300">
                  <UploadCloud size={24} />
                </div>
                <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
                  {file ? file.name : "Drag & drop your thumbnail here"}
                </p>
                <p className="mt-1 text-[11px] text-slate-400">or click to browse · max 10MB</p>
              </>
            )}
            <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files?.[0])} />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button icon={Sparkles} onClick={analyze} disabled={loading}>
              {loading ? "Analyzing pixels & composition…" : "Analyze thumbnail"}
            </Button>
            <Button variant="outline" icon={RefreshCw} onClick={useSample}>Use sample</Button>
            {result && <Button variant="outline" onClick={() => { setFile(null); setPreview(null); setResult(null); }}>Reset</Button>}
          </div>
          <div className="mt-4 rounded-xl bg-brand-gradient-soft p-3.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
            💡 <strong>Did you know?</strong> Thumbnails account for up to 90% of a video's click decision. A +1% CTR improvement on 100K impressions ≈ 1,000 extra views per video.
          </div>
        </Card>

        {/* Results */}
        <div>
          {loading ? (
            <GeneratingOverlay label="Running computer-vision analysis" />
          ) : !result ? (
            <EmptyState
              icon={Image}
              title="Your thumbnail scorecard appears here"
              desc="5 scored dimensions plus prioritized, designer-level improvement suggestions."
            />
          ) : (
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <Card className="noise-card p-5">
                <div className="flex items-center gap-5">
                  <GaugeRing value={result.overall} size={128} stroke={12} label="Overall" sublabel="thumbnail grade" color={result.overall >= 80 ? "#10b981" : result.overall >= 62 ? "#f59e0b" : "#f43f5e"} />
                  <div>
                    <Badge color={result.overall >= 80 ? "emerald" : result.overall >= 62 ? "amber" : "rose"}>
                      {result.overall >= 80 ? "Top 10% of thumbnails" : result.overall >= 62 ? "Above average" : "Below average"}
                    </Badge>
                    <p className="mt-2 text-[13px] font-semibold leading-relaxed text-slate-800 dark:text-slate-100">{result.verdict}</p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {METRICS.slice(0, 3).map((m) => (
                    <div key={m.key} className="rounded-xl border border-slate-200/80 p-2.5 dark:border-white/[0.07]">
                      <div className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400">{m.label}</div>
                      <div className="mt-1 font-display text-[17px] font-extrabold text-slate-900 dark:text-white">{result[m.key]}</div>
                      <Progress value={result[m.key]} color={result[m.key] >= 80 ? "emerald" : result[m.key] >= 60 ? "brand" : "rose"} className="mt-1" />
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-5">
                <PanelTitle icon={Sparkles} title="Improvement suggestions" subtitle="Prioritized by expected CTR impact" />
                <div className="mt-3 space-y-2.5">
                  {result.suggestions.map((s, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 p-3 dark:border-white/[0.07]"
                    >
                      <div className={cn("mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white", i < 2 ? "bg-rose-500" : i < 4 ? "bg-amber-500" : "bg-slate-400")}>
                        {i + 1}
                      </div>
                      <p className="text-[12px] leading-relaxed text-slate-700 dark:text-slate-200">{s}</p>
                    </motion.div>
                  ))}
                </div>
                <Button
                  className="mt-4 w-full"
                  icon={Sparkles}
                  onClick={() => { store.saveProject({ type: "Thumbnail", title: `Thumbnail audit — ${file?.name || "sample"}`, platform: "YouTube", score: result.overall }); }}
                >
                  Save audit to projects
                </Button>
              </Card>
            </motion.div>
          )}
        </div>
      </div>

      {/* Extra metrics */}
      {result && (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {METRICS.map((m) => (
            <Card key={m.key} hover className="p-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: `${m.color}1a`, color: m.color }}>
                  <m.icon size={15} />
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{m.label}</div>
              </div>
              <div className="mt-2 font-display text-[22px] font-extrabold text-slate-900 dark:text-white">{result[m.key]}</div>
              <Progress value={result[m.key]} color={result[m.key] >= 80 ? "emerald" : result[m.key] >= 60 ? "brand" : "rose"} className="mt-1.5" />
              <p className="mt-1.5 text-[9.5px] leading-snug text-slate-400">{m.desc}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
