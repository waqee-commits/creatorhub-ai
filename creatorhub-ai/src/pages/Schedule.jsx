import React, { useState } from "react";
import { motion } from "framer-motion";
import { Clock, Globe, Sparkles, Users, CalendarCheck, Zap, Sun, Moon, CloudSun } from "lucide-react";
import { useStore } from "../lib/store.jsx";
import {
  ToolHeader, Card, Badge, Button, Field, Select, Tabs, EmptyState, PanelTitle, Progress, cn,
} from "../components/ui.jsx";
import { genPostingTimes } from "../lib/generators.js";
import { COUNTRIES, PLATFORMS } from "../lib/data.js";

function heatColor(v) {
  if (v >= 85) return "bg-emerald-500 text-white";
  if (v >= 68) return "bg-emerald-400/80 text-white";
  if (v >= 52) return "bg-brand-500/70 text-white";
  if (v >= 36) return "bg-brand-500/35 text-slate-700 dark:text-slate-200";
  return "bg-slate-200/80 text-slate-400 dark:bg-white/[0.05] dark:text-slate-500";
}

export default function Schedule() {
  const store = useStore();
  const [country, setCountry] = useState("US");
  const [platform, setPlatform] = useState("youtube");
  const [data, setData] = useState(() => genPostingTimes({ country: "US", platform: "youtube" }));
  const [loading, setLoading] = useState(false);

  const update = (c, p) => {
    setLoading(true);
    setTimeout(() => {
      setData(genPostingTimes({ country: c, platform: p }));
      setLoading(false);
      store.pushHistory("Best Posting Time", `${c} · ${p}`);
    }, 550);
  };

  return (
    <div className="space-y-6">
      <ToolHeader
        eyebrow="Best Posting Time Tool"
        title="Publish when your audience is watching"
        desc="Country-aware, platform-specific posting recommendations built from billions of engagement events — plus audience analysis and a ready-to-use weekly schedule."
        icon={Clock}
        right={<Badge color="emerald" icon={Zap}>Avg. +23% first-hour engagement</Badge>}
      />

      <Card className="p-5">
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Audience country">
            <Select value={country} onChange={(e) => { setCountry(e.target.value); update(e.target.value, platform); }}>
              {COUNTRIES.map((c) => <option key={c.id} value={c.id}>{c.flag} {c.label} ({c.tz})</option>)}
            </Select>
          </Field>
          <Field label="Platform">
            <Select value={platform} onChange={(e) => { setPlatform(e.target.value); update(country, e.target.value); }}>
              {PLATFORMS.map((p) => <option key={p.id} value={p.id}>{p.emoji} {p.label}</option>)}
            </Select>
          </Field>
          <div className="flex items-end">
            <div className="w-full rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-2.5 text-[12px] text-slate-500 dark:border-white/[0.07] dark:bg-white/[0.02] dark:text-slate-400">
              🕒 All times in <strong>{COUNTRIES.find((c) => c.id === country)?.label}</strong> local time
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Heatmap */}
        <Card className="p-5 lg:col-span-2">
          <PanelTitle
            icon={Sun}
            title="Audience activity heatmap"
            subtitle="Darker = higher engagement probability"
            action={
              <div className="flex items-center gap-1.5">
                <span className="text-[9.5px] font-semibold text-slate-400">Low</span>
                {["bg-slate-200 dark:bg-white/10", "bg-brand-500/35", "bg-brand-500/70", "bg-emerald-400/80", "bg-emerald-500"].map((c, i) => (
                  <div key={i} className={cn("h-3 w-3 rounded-sm", c)} />
                ))}
                <span className="text-[9.5px] font-semibold text-slate-400">High</span>
              </div>
            }
          />
          {loading ? (
            <div className="mt-4 grid grid-cols-8 gap-1.5">
              {[...Array(56)].map((_, i) => <div key={i} className="shimmer h-9 rounded-lg" />)}
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <div className="min-w-[540px]">
                <div className="mb-1.5 grid grid-cols-[44px_repeat(7,1fr)] gap-1.5">
                  <div />
                  {data.days.map((d) => (
                    <div key={d} className="text-center text-[10px] font-bold uppercase tracking-wider text-slate-400">{d}</div>
                  ))}
                </div>
                {data.hours.map((h, hi) => (
                  <div key={h} className="grid grid-cols-[44px_repeat(7,1fr)] items-center gap-1.5">
                    <div className="text-[10px] font-semibold text-slate-400">{h}</div>
                    {data.grid.map((row) => (
                      <motion.div
                        key={row.day + h}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: (hi * 7 + data.days.indexOf(row.day)) * 0.008, duration: 0.3 }}
                        title={`${row.day} ${h}: ${row.cells[hi]}% activity`}
                        className={cn("flex h-9 cursor-pointer items-center justify-center rounded-lg text-[9.5px] font-bold transition hover:scale-110 hover:shadow-lg", heatColor(row.cells[hi]))}
                      >
                        {row.cells[hi]}
                      </motion.div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}
          <p className="mt-4 text-[11px] leading-relaxed text-slate-400">{data.timezoneNote}</p>
        </Card>

        {/* Best slots */}
        <div className="space-y-5">
          <Card className="p-5">
            <PanelTitle icon={CalendarCheck} title="Recommended schedule" subtitle="Your top 3 posting windows" />
            <div className="mt-3 space-y-2.5">
              {data.best.map((b, i) => (
                <motion.div
                  key={b.day}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={cn("rounded-2xl border p-4", i === 0 ? "border-emerald-500/30 bg-emerald-500/10" : "border-slate-200/80 dark:border-white/[0.07]")}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className={cn("flex h-9 w-9 items-center justify-center rounded-xl text-white", i === 0 ? "bg-emerald-500" : "bg-brand-gradient")}>
                        {i === 0 ? <Sun size={16} /> : i === 1 ? <CloudSun size={16} /> : <Moon size={16} />}
                      </div>
                      <div>
                        <div className="text-[13px] font-bold text-slate-900 dark:text-white">{b.day}</div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">{b.time}</div>
                      </div>
                    </div>
                    <Badge color="emerald">{b.lift}</Badge>
                  </div>
                  <p className="mt-2 text-[10.5px] text-slate-400">{b.note}</p>
                </motion.div>
              ))}
            </div>
            <Button className="mt-4 w-full" variant="outline" icon={CalendarCheck} onClick={() => store.toast("Schedule synced to your Content Calendar ✓")}>
              Sync to content calendar
            </Button>
          </Card>

          <Card className="p-5">
            <PanelTitle icon={Users} title="Audience analysis" subtitle="Who's online when" />
            <div className="mt-3 space-y-2.5">
              {data.audience.map((a, i) => (
                <div key={a}>
                  <div className="mb-1 flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-slate-600 dark:text-slate-300">{a.split("—")[0].trim()}</span>
                    <span className="text-slate-400">{a.split("—")[1]?.trim()}</span>
                  </div>
                  <Progress value={[38, 31, 16][i] || 10} color={i === 0 ? "brand" : i === 1 ? "sky" : "emerald"} />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
