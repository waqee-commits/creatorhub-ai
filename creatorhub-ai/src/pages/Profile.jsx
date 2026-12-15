import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  User, Folder, History, Settings, Trash2, Crown, Zap, Flame, Trophy, Sparkles,
  Download, LogOut, ChevronRight, Star,
} from "lucide-react";
import { useStore } from "../lib/store.jsx";
import {
  ToolHeader, Card, Badge, Button, Tabs, Stat, GaugeRing, Progress, EmptyState, PanelTitle, Modal, cn,
} from "../components/ui.jsx";
import { SAMPLE_PROJECTS } from "../lib/data.js";

const TABS = [
  { id: "projects", label: "Saved Projects", emoji: "📁" },
  { id: "history", label: "Recent Activity", emoji: "🕘" },
  { id: "settings", label: "Settings", emoji: "⚙️" },
];

export default function Profile({ navigate }) {
  const store = useStore();
  const [tab, setTab] = useState("projects");
  const user = store.user;
  const projects = store.projects.length ? store.projects : SAMPLE_PROJECTS.map((p) => ({ ...p, savedAt: new Date().toISOString() }));

  return (
    <div className="space-y-6">
      <ToolHeader
        eyebrow="Your Workspace"
        title="Profile, projects & activity"
        desc="Everything you've created with CreatorHub AI — saved projects, generation history, growth stats and account settings."
        icon={User}
        right={
          user ? (
            <Badge color="emerald" icon={Flame}>{store.streak}-day streak · Level 8</Badge>
          ) : (
            <Button icon={Sparkles} onClick={() => store.signIn()}>Sign in to sync</Button>
          )
        }
      />

      {/* Profile card */}
      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="noise-card p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-gradient text-[20px] font-extrabold text-white shadow-lg shadow-brand-600/30">
              {user ? user.avatar : "AI"}
            </div>
            <div>
              <h2 className="font-display text-[18px] font-extrabold text-slate-900 dark:text-white">
                {user ? user.name : "Guest Creator"}
              </h2>
              <p className="text-[11.5px] text-slate-400">{user ? user.email : "Sign in to save projects and sync history"}</p>
              <div className="mt-1.5 flex gap-1.5">
                <Badge color={store.plan === "free" ? "slate" : store.plan === "pro" ? "violet" : "amber"} icon={store.plan === "free" ? Zap : Crown}>
                  {store.plan === "free" ? "Free plan" : store.plan === "pro" ? "Pro plan" : "Enterprise"}
                </Badge>
                <Badge color="emerald" icon={Star}>Level 8 creator</Badge>
              </div>
            </div>
          </div>
          <div className="mt-5">
            <div className="mb-1.5 flex items-center justify-between text-[10.5px] font-semibold text-slate-400">
              <span>Progress to Level 9</span>
              <span>{store.xp.toLocaleString()} / 3,000 XP</span>
            </div>
            <Progress value={Math.min(100, (store.xp / 3000) * 100)} />
          </div>
          <div className="mt-5 grid grid-cols-3 gap-2.5">
            {[
              ["Projects", projects.length],
              ["Generations", store.history.length + 24],
              ["Streak", `${store.streak}d`],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-slate-200/80 p-3 text-center dark:border-white/[0.07]">
                <div className="font-display text-[17px] font-extrabold text-slate-900 dark:text-white">{v}</div>
                <div className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400">{k}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2">
            {store.plan === "free" && (
              <Button className="w-full" icon={Crown} onClick={() => navigate("pricing")}>Upgrade to Pro</Button>
            )}
            {user && (
              <Button variant="outline" className="w-full" icon={LogOut} onClick={store.signOut}>Sign out</Button>
            )}
          </div>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 lg:col-span-2">
          <Stat label="Total generations" value="3920" delta="+214" icon={Sparkles} spark={[20, 28, 24, 35, 42, 38, 47, 55]} />
          <Stat label="Time saved" value="184" suffix=" hrs" icon={Zap} spark={[4, 12, 22, 34, 48, 66, 88, 120]} />
          <Stat label="Content pieces" value="148" delta="+6" icon={Star} spark={[2, 3, 3, 4, 4, 5, 5, 6]} />
          <Stat label="Growth score" value="82" delta="+5 pts" icon={Trophy} spark={[58, 62, 66, 70, 73, 77, 80, 82]} />
          <Card className="col-span-2 flex items-center gap-5 p-5">
            <GaugeRing value={82} size={110} stroke={11} label="Growth Score" color="#8b5cf6" />
            <div>
              <h3 className="font-display text-[15px] font-bold text-slate-900 dark:text-white">Your creator growth score</h3>
              <p className="mt-1 max-w-md text-[12px] leading-relaxed text-slate-500 dark:text-slate-400">
                Based on consistency (streak), tool usage, trend adoption and publishing cadence. Top 12% of creators this month —
                publish 2 more videos this week to reach Level 9.
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                <Badge color="emerald">Consistency: 92</Badge>
                <Badge color="violet">SEO usage: 84</Badge>
                <Badge color="amber">Trend adoption: 71</Badge>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Tabs tabs={TABS} value={tab} onChange={setTab} />

      {tab === "projects" && (
        <div className="grid gap-3 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Card hover className="flex items-center gap-4 p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient-soft text-[19px]">
                  {p.type === "Script" ? "📜" : p.type === "SEO" ? "🔍" : p.type === "Hooks" ? "🧲" : p.type === "Competitor" ? "🕵️" : p.type === "Thumbnail" ? "🖼️" : "📦"}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-bold text-slate-800 dark:text-slate-100">{p.title}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5">
                    <Badge color="slate">{p.type}</Badge>
                    <Badge color="violet">{p.platform}</Badge>
                    <span className="text-[10px] text-slate-400">{p.date || "Saved recently"}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge color={p.score >= 90 ? "emerald" : "violet"}>★ {p.score}</Badge>
                  {store.projects.length > 0 && (
                    <button
                      onClick={() => store.removeProject(p.id)}
                      className="rounded-lg p-2 text-slate-300 transition hover:text-rose-500 dark:text-slate-600"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {tab === "history" && (
        <Card className="p-5">
          <PanelTitle icon={History} title="Recent AI generations" subtitle="Your latest searches across all tools" />
          {store.history.length === 0 ? (
            <div className="mt-4">
              <EmptyState
                icon={History}
                title="No activity yet"
                desc="Your generation history will appear here as you use the AI tools."
                action={<Button icon={Sparkles} onClick={() => navigate("ideas")}>Start generating</Button>}
              />
            </div>
          ) : (
            <div className="mt-4 space-y-2">
              {store.history.map((h) => (
                <div key={h.id} className="flex items-center gap-3 rounded-xl border border-slate-200/80 px-4 py-3 dark:border-white/[0.07]">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient-soft text-brand-600 dark:text-brand-300">
                    <Sparkles size={14} />
                  </div>
                  <div className="flex-1">
                    <p className="text-[12px] font-semibold text-slate-800 dark:text-slate-100">{h.query}</p>
                    <p className="text-[10px] text-slate-400">{h.tool}</p>
                  </div>
                  <span className="text-[10px] text-slate-400">
                    {new Date(h.at).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}

      {tab === "settings" && (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card className="p-5">
            <PanelTitle icon={Settings} title="Account settings" />
            <div className="mt-4 space-y-3">
              {[
                ["Display name", user?.name || "Guest Creator"],
                ["Email", user?.email || "Not signed in"],
                ["Timezone", "Auto-detected (America/New_York)"],
                ["Default platform", "YouTube"],
                ["Default niche", "AI & Technology"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between rounded-xl border border-slate-200/80 px-4 py-2.5 dark:border-white/[0.07]">
                  <span className="text-[11.5px] font-semibold text-slate-500">{k}</span>
                  <span className="text-[12px] font-medium text-slate-800 dark:text-slate-100">{v}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-5">
            <PanelTitle icon={Zap} title="Preferences" />
            <div className="mt-4 space-y-2.5">
              {[
                ["Daily trend briefing email", true],
                ["Streak reminders", true],
                ["New feature announcements", true],
                ["Weekly growth report", true],
                ["Community reply notifications", false],
              ].map(([label, on]) => (
                <label key={label} className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 px-4 py-2.5 dark:border-white/[0.07]">
                  <span className="text-[12px] font-medium text-slate-700 dark:text-slate-200">{label}</span>
                  <div className={cn("relative h-5.5 w-10 rounded-full transition", on ? "bg-brand-gradient" : "bg-slate-200 dark:bg-white/10")}>
                    <div className={cn("absolute top-0.5 h-4.5 w-4.5 rounded-full bg-white shadow transition-all", on ? "left-5" : "left-0.5")} />
                  </div>
                </label>
              ))}
              <Button variant="outline" className="w-full" icon={Download} onClick={() => store.toast("Your data export will be emailed shortly ✓")}>
                Export all my data (GDPR)
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
