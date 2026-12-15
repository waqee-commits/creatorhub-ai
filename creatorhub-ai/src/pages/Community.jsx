import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MessageSquare, Sparkles, Trophy, Lightbulb, Heart, MessageCircle, Plus, Users,
  TrendingUp, Star, Send,
} from "lucide-react";
import { useStore } from "../lib/store.jsx";
import {
  ToolHeader, Card, Badge, Button, Tabs, Field, Textarea, Input, Modal, PanelTitle, EmptyState, cn,
} from "../components/ui.jsx";
import { COMMUNITY } from "../lib/data.js";

const TABS = [
  { id: "discussions", label: "Discussions", emoji: "💬" },
  { id: "stories", label: "Success Stories", emoji: "🏆" },
  { id: "prompts", label: "AI Prompt Sharing", emoji: "🧠" },
  { id: "tips", label: "Growth Tips", emoji: "🚀" },
];

const TAG_COLORS = { Growth: "emerald", SEO: "violet", "Success Story": "amber", Prompts: "sky" };

export default function Community() {
  const store = useStore();
  const [tab, setTab] = useState("discussions");
  const [composeOpen, setComposeOpen] = useState(false);
  const [postTitle, setPostTitle] = useState("");
  const [postBody, setPostBody] = useState("");
  const [liked, setLiked] = useState({});

  const publish = () => {
    if (!postTitle.trim()) return;
    setComposeOpen(false);
    store.toast("Posted to the community! 🎉");
    store.addXp(40);
    setPostTitle("");
    setPostBody("");
  };

  return (
    <div className="space-y-6">
      <ToolHeader
        eyebrow="Creator Community"
        title="Grow together with 48,000+ creators"
        desc="Discuss strategies, share winning AI prompts, learn from success stories and get daily growth tips from creators who are doing it right now."
        icon={MessageSquare}
        right={
          <div className="flex items-center gap-2">
            <div className="glass flex items-center gap-2 rounded-2xl px-4 py-2.5">
              <Users size={16} className="text-brand-500" />
              <div>
                <div className="font-display text-[15px] font-extrabold leading-none text-slate-900 dark:text-white">48,291</div>
                <div className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">members</div>
              </div>
            </div>
            <Button size="sm" icon={Plus} onClick={() => setComposeOpen(true)}>New post</Button>
          </div>
        }
      />

      <Tabs tabs={TABS} value={tab} onChange={setTab} />

      <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        {tab === "discussions" && (
          <div className="grid gap-4 lg:grid-cols-2">
            {COMMUNITY.discussions.map((d, i) => (
              <motion.div key={d.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
                <Card hover className="flex h-full flex-col p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient-soft text-[19px]">{d.avatar}</div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[12px] font-bold text-slate-800 dark:text-slate-100">{d.author}</span>
                        <span className="text-[10.5px] text-slate-400">{d.handle} · {d.time}</span>
                        <Badge color={TAG_COLORS[d.tag] || "slate"}>{d.tag}</Badge>
                      </div>
                      <h3 className="mt-2 font-display text-[14.5px] font-bold leading-snug text-slate-900 dark:text-white">{d.title}</h3>
                      <p className="mt-1.5 text-[12px] leading-relaxed text-slate-500 dark:text-slate-400">{d.body}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-4 border-t border-slate-200/70 pt-3 dark:border-white/[0.06]">
                    <button
                      onClick={() => setLiked((l) => ({ ...l, [d.id]: !l[d.id] }))}
                      className={cn("flex items-center gap-1.5 text-[11.5px] font-semibold transition", liked[d.id] ? "text-rose-500" : "text-slate-400 hover:text-rose-500")}
                    >
                      <Heart size={14} fill={liked[d.id] ? "currentColor" : "none"} /> {d.likes + (liked[d.id] ? 1 : 0)}
                    </button>
                    <button className="flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-400 transition hover:text-brand-500">
                      <MessageCircle size={14} /> {d.replies} replies
                    </button>
                    <button
                      onClick={() => store.toast("Post shared to your network ✓")}
                      className="ml-auto text-[11px] font-semibold text-brand-500 hover:underline"
                    >
                      Share →
                    </button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {tab === "stories" && (
          <div className="grid gap-4 md:grid-cols-2">
            {COMMUNITY.stories.map((s, i) => (
              <motion.div key={s.name} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.07 }}>
                <Card hover className="noise-card h-full p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-[22px] shadow-lg">{s.avatar}</div>
                    <div>
                      <div className="text-[13.5px] font-bold text-slate-900 dark:text-white">{s.name}</div>
                      <div className="text-[10.5px] text-slate-400">{s.niche} · {s.platform} · {s.months} months</div>
                    </div>
                    <Trophy size={18} className="ml-auto text-amber-500" />
                  </div>
                  <div className="mt-4 flex items-center justify-center gap-3 rounded-2xl border border-slate-200/80 p-4 dark:border-white/[0.07]">
                    <div className="text-center">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Before</div>
                      <div className="font-display text-[19px] font-extrabold text-slate-400">{s.before}</div>
                    </div>
                    <div className="flex flex-col items-center">
                      <TrendingUp size={16} className="text-emerald-500" />
                      <div className="h-0.5 w-14 bg-gradient-to-r from-slate-300 to-emerald-400" />
                    </div>
                    <div className="text-center">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-500">After</div>
                      <div className="font-display text-[19px] font-extrabold text-emerald-500">{s.after}</div>
                    </div>
                  </div>
                  <p className="mt-4 text-[12px] italic leading-relaxed text-slate-600 dark:text-slate-300">“{s.quote}”</p>
                  <Button size="sm" variant="outline" className="mt-4 w-full" icon={Star} onClick={() => store.toast("Story saved to your inspiration board ✓")}>
                    Save as inspiration
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {tab === "prompts" && (
          <div className="grid gap-4 md:grid-cols-2">
            {COMMUNITY.prompts.map((p, i) => (
              <motion.div key={p.title} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                <Card hover className="flex h-full flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Badge color="sky" icon={Sparkles}>AI Prompt</Badge>
                      <h3 className="mt-2 font-display text-[14.5px] font-bold text-slate-900 dark:text-white">{p.title}</h3>
                      <p className="text-[10.5px] text-slate-400">by {p.author} · used {p.uses} times</p>
                    </div>
                  </div>
                  <div className="mt-3 flex-1 rounded-xl border border-brand-500/20 bg-brand-gradient-soft p-3.5">
                    <p className="text-[11.5px] leading-relaxed text-slate-700 dark:text-slate-200">{p.body}</p>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <Button size="xs" variant="outline" icon={Sparkles} onClick={() => { navigator.clipboard?.writeText(p.body); store.toast("Prompt copied — paste it into any AI tool ✓"); }}>
                      Copy prompt
                    </Button>
                    <Button size="xs" variant="ghost" icon={Heart} onClick={() => store.toast("Prompt upvoted ✓")}>Upvote</Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {tab === "tips" && (
          <div className="grid gap-4 md:grid-cols-2">
            {COMMUNITY.tips.map((t, i) => (
              <motion.div key={t.title} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                <Card hover className="h-full p-5">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white">
                      <Lightbulb size={16} />
                    </div>
                    <Badge color="emerald">{t.tag}</Badge>
                  </div>
                  <h3 className="mt-3 font-display text-[14.5px] font-bold leading-snug text-slate-900 dark:text-white">{t.title}</h3>
                  <p className="mt-2 text-[12px] leading-relaxed text-slate-500 dark:text-slate-400">{t.body}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Compose modal */}
      <Modal open={composeOpen} onClose={() => setComposeOpen(false)} title="Share with the community">
        <div className="space-y-3.5">
          <Field label="Title">
            <Input placeholder="What did you discover today?" value={postTitle} onChange={(e) => setPostTitle(e.target.value)} />
          </Field>
          <Field label="Body">
            <Textarea rows={5} placeholder="Share your win, strategy or question…" value={postBody} onChange={(e) => setPostBody(e.target.value)} />
          </Field>
          <Button className="w-full" size="lg" icon={Send} onClick={publish}>Publish post (+40 XP)</Button>
        </div>
      </Modal>
    </div>
  );
}
