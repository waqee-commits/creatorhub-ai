import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Lightbulb, TrendingUp, ScrollText, Search, Wrench, Music2, Instagram,
  Users, Image, Magnet, Clock, CalendarDays, Package, Sun, Moon, Bell, Flame, Menu, X,
  LogIn, LogOut, Sparkles, ChevronLeft, ChevronRight, MessageSquare, CreditCard, Shield,
  User, Zap, Crown, Check, Mail, Globe, Rocket, Star, BarChart3, Settings,
} from "lucide-react";
import { useStore } from "../lib/store.jsx";
import { cn, Button, Badge, Modal, Input, Field, Toasts } from "./ui.jsx";

export const NAV = [
  {
    group: "Overview",
    items: [{ id: "dashboard", label: "Creator Dashboard", icon: LayoutDashboard }],
  },
  {
    group: "AI Create",
    items: [
      { id: "ideas", label: "Viral Idea Generator", icon: Lightbulb },
      { id: "scripts", label: "AI Script Generator", icon: ScrollText },
      { id: "seo", label: "SEO Generator", icon: Search },
      { id: "hooks", label: "AI Hook Generator", icon: Magnet },
      { id: "pack", label: "Content Pack Generator", icon: Package, badge: "NEW" },
    ],
  },
  {
    group: "Discover",
    items: [
      { id: "trends", label: "Trending Discovery", icon: TrendingUp },
      { id: "daily", label: "Daily Creator Zone", icon: Flame, badge: "DAILY" },
    ],
  },
  {
    group: "Grow",
    items: [
      { id: "youtube", label: "YouTube SEO Toolkit", icon: Wrench },
      { id: "tiktok", label: "TikTok Growth Tool", icon: Music2 },
      { id: "instagram", label: "Instagram Reels Kit", icon: Instagram },
      { id: "competitor", label: "Competitor Analyzer", icon: Users },
      { id: "thumbnail", label: "Thumbnail Analyzer", icon: Image },
      { id: "schedule", label: "Best Posting Time", icon: Clock },
    ],
  },
  {
    group: "Plan & Connect",
    items: [
      { id: "calendar", label: "Content Calendar", icon: CalendarDays },
      { id: "community", label: "Community", icon: MessageSquare },
    ],
  },
  {
    group: "Account",
    items: [
      { id: "profile", label: "Profile & Projects", icon: User },
      { id: "pricing", label: "Plans & Billing", icon: CreditCard },
      { id: "admin", label: "Admin Panel", icon: Shield, badge: "PRO" },
    ],
  },
];

export default function Layout({ route, navigate, children }) {
  const store = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("signin");
  const [notifOpen, setNotifOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const creditsLeft = Math.max(0, store.credits.limit - store.credits.used);
  const current = useMemo(() => {
    for (const g of NAV) {
      const f = g.items.find((i) => i.id === route);
      if (f) return f;
    }
    return NAV[0].items[0];
  }, [route]);

  const go = (id) => {
    navigate(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const doAuth = (provider) => {
    if (provider === "email") {
      if (!email.trim()) return;
      store.signIn(name.trim() || email.split("@")[0], email.trim(), "email");
    } else {
      const n = provider === "google" ? "Alex Rivera" : provider === "github" ? "Sam Dev" : "Alex Creator";
      store.signIn(n, n.toLowerCase().replace(" ", ".") + "@" + provider + ".com", provider);
    }
    setAuthOpen(false);
    setName("");
    setEmail("");
  };

  return (
    <div className="min-h-screen">
      {/* ────────── Sidebar ────────── */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 hidden flex-col border-r border-slate-200/80 bg-white/85 backdrop-blur-2xl transition-all duration-300 dark:border-white/[0.06] dark:bg-ink-900/80 lg:flex",
          collapsed ? "w-[84px]" : "w-[264px]"
        )}
      >
        {/* Brand */}
        <div className={cn("flex items-center gap-3 px-5 py-5", collapsed && "justify-center px-0")}>
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient shadow-lg shadow-brand-600/30">
            <Rocket size={19} className="text-white" strokeWidth={2.4} />
            <div className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-400 dark:border-ink-900" />
          </div>
          {!collapsed && (
            <div className="leading-tight">
              <div className="font-display text-[16.5px] font-extrabold tracking-tight text-slate-900 dark:text-white">
                CreatorHub <span className="text-gradient">AI</span>
              </div>
              <div className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-slate-400">Creator Growth OS</div>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 pb-4">
          {NAV.map((group) => (
            <div key={group.group} className="mb-4">
              {!collapsed && (
                <div className="mb-1.5 px-2.5 text-[9.5px] font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
                  {group.group}
                </div>
              )}
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const active = route === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => go(item.id)}
                      title={collapsed ? item.label : undefined}
                      className={cn(
                        "group relative flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-[13px] font-semibold transition-all",
                        collapsed && "justify-center px-0",
                        active
                          ? "text-white shadow-md shadow-brand-600/25"
                          : "text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-white"
                      )}
                      style={active ? { backgroundImage: "linear-gradient(92deg,#7c3aed,#6366f1)" } : undefined}
                    >
                      <item.icon size={17} strokeWidth={2.2} className="shrink-0" />
                      {!collapsed && (
                        <>
                          <span className="flex-1 text-left">{item.label}</span>
                          {item.badge && (
                            <span
                              className={cn(
                                "rounded-full px-1.5 py-0.5 text-[8.5px] font-extrabold tracking-wider",
                                active ? "bg-white/25 text-white" : "bg-brand-500/12 text-brand-500 dark:text-brand-300"
                              )}
                            >
                              {item.badge}
                            </span>
                          )}
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Plan card */}
        {!collapsed && (
          <div className="mx-3 mb-3 rounded-2xl border border-brand-500/20 bg-brand-gradient-soft p-3.5">
            <div className="flex items-center gap-2">
              {store.plan === "free" ? <Zap size={14} className="text-brand-500" /> : <Crown size={14} className="text-amber-500" />}
              <span className="text-[11.5px] font-bold text-slate-700 dark:text-slate-200">
                {store.plan === "free" ? `${creditsLeft} credits left today` : store.plan === "pro" ? "Pro — Unlimited" : "Enterprise — Team"}
              </span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200/70 dark:bg-white/10">
              <div
                className="h-full rounded-full bg-brand-gradient transition-all"
                style={{ width: store.plan === "free" ? `${(creditsLeft / 25) * 100}%` : "100%" }}
              />
            </div>
            {store.plan === "free" && (
              <button
                onClick={() => go("pricing")}
                className="btn-primary mt-2.5 w-full rounded-lg py-1.5 text-[11px] font-bold"
              >
                Upgrade to Pro →
              </button>
            )}
          </div>
        )}

        <button
          onClick={() => setCollapsed((c) => !c)}
          className="mx-3 mb-4 flex items-center justify-center gap-2 rounded-xl border border-slate-200/80 py-2 text-[11px] font-semibold text-slate-400 transition hover:text-slate-600 dark:border-white/[0.07] dark:hover:text-white"
        >
          {collapsed ? <ChevronRight size={14} /> : <><ChevronLeft size={14} /> Collapse</>}
        </button>
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed inset-y-0 left-0 z-50 w-[268px] overflow-y-auto border-r border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-ink-900 lg:hidden"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient">
                    <Rocket size={17} className="text-white" />
                  </div>
                  <div className="font-display text-[15px] font-extrabold text-slate-900 dark:text-white">
                    CreatorHub <span className="text-gradient">AI</span>
                  </div>
                </div>
                <button onClick={() => setMobileOpen(false)} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10">
                  <X size={18} />
                </button>
              </div>
              {NAV.map((group) => (
                <div key={group.group} className="mb-3">
                  <div className="mb-1 px-2 text-[9.5px] font-bold uppercase tracking-[0.18em] text-slate-400">{group.group}</div>
                  {group.items.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => go(item.id)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition",
                        route === item.id
                          ? "bg-brand-gradient text-white shadow-md"
                          : "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-white"
                      )}
                    >
                      <item.icon size={17} />
                      {item.label}
                    </button>
                  ))}
                </div>
              ))}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ────────── Main column ────────── */}
      <div className={cn("transition-all duration-300", collapsed ? "lg:pl-[84px]" : "lg:pl-[264px]")}>
        {/* Topbar */}
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/75 backdrop-blur-xl dark:border-white/[0.06] dark:bg-ink-950/75">
          <div className="flex items-center gap-3 px-4 py-3 lg:px-7">
            <button onClick={() => setMobileOpen(true)} className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10 lg:hidden">
              <Menu size={19} />
            </button>

            <div className="hidden items-center gap-2 text-[12px] font-semibold text-slate-400 md:flex">
              <span>Workspace</span>
              <span>/</span>
              <span className="text-slate-700 dark:text-slate-200">{current.label}</span>
            </div>

            <div className="ml-auto flex items-center gap-2">
              {/* Streak */}
              <div className="hidden items-center gap-1.5 rounded-full border border-orange-500/25 bg-orange-500/10 px-3 py-1.5 sm:flex">
                <Flame size={13} className="text-orange-500" />
                <span className="text-[11.5px] font-bold text-orange-600 dark:text-orange-400">{store.streak}-day streak</span>
              </div>

              {/* Credits */}
              {store.plan === "free" && (
                <div className="hidden items-center gap-1.5 rounded-full border border-brand-500/25 bg-brand-500/10 px-3 py-1.5 md:flex">
                  <Zap size={13} className="text-brand-500" />
                  <span className="text-[11.5px] font-bold text-brand-600 dark:text-brand-300">{creditsLeft} credits</span>
                </div>
              )}

              {/* Theme */}
              <button
                onClick={store.toggleTheme}
                className="rounded-xl border border-slate-200/80 bg-white p-2 text-slate-500 transition hover:text-brand-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300 dark:hover:text-white"
                title="Toggle theme"
              >
                {store.theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
              </button>

              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setNotifOpen((o) => !o)}
                  className="relative rounded-xl border border-slate-200/80 bg-white p-2 text-slate-500 transition hover:text-brand-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300 dark:hover:text-white"
                >
                  <Bell size={17} />
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[8.5px] font-bold text-white">3</span>
                </button>
                <AnimatePresence>
                  {notifOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      className="glass absolute right-0 top-12 w-[320px] rounded-2xl p-3 shadow-2xl"
                    >
                      <div className="mb-2 px-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">Notifications</div>
                      {[
                        { icon: TrendingUp, color: "text-emerald-500", text: "7 breakout trends detected in your niche today", time: "12m ago" },
                        { icon: Flame, color: "text-orange-500", text: "Daily Creator Challenge resets in 6 hours", time: "1h ago" },
                        { icon: Sparkles, color: "text-violet-500", text: "Your weekly growth report is ready (+18% reach)", time: "3h ago" },
                      ].map((n, i) => (
                        <div key={i} className="flex items-start gap-2.5 rounded-xl p-2.5 transition hover:bg-slate-100/70 dark:hover:bg-white/[0.05]">
                          <n.icon size={15} className={cn("mt-0.5 shrink-0", n.color)} />
                          <div>
                            <p className="text-[12px] font-medium leading-snug text-slate-700 dark:text-slate-200">{n.text}</p>
                            <p className="mt-0.5 text-[10px] text-slate-400">{n.time}</p>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* User */}
              {store.user ? (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => go("profile")}
                    className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white py-1.5 pl-1.5 pr-3 transition hover:border-brand-400/60 dark:border-white/10 dark:bg-white/[0.05]"
                  >
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-gradient text-[10.5px] font-bold text-white">
                      {store.user.avatar}
                    </div>
                    <div className="hidden text-left leading-tight sm:block">
                      <div className="text-[11.5px] font-bold text-slate-800 dark:text-slate-100">{store.user.name.split(" ")[0]}</div>
                      <div className="text-[9px] font-semibold uppercase tracking-wider text-brand-500">
                        {store.plan === "free" ? "Free plan" : store.plan === "pro" ? "Pro plan" : "Enterprise"}
                      </div>
                    </div>
                  </button>
                  <button onClick={store.signOut} title="Sign out" className="rounded-xl p-2 text-slate-400 transition hover:text-rose-500">
                    <LogOut size={16} />
                  </button>
                </div>
              ) : (
                <Button size="sm" icon={LogIn} onClick={() => setAuthOpen(true)}>
                  Sign in
                </Button>
              )}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="min-h-[calc(100vh-61px)] px-4 py-6 lg:px-7 lg:py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={route}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* ────────── Auth modal ────────── */}
      <Modal open={authOpen} onClose={() => setAuthOpen(false)} title={authMode === "signin" ? "Welcome back 👋" : "Create your account"}>
        <div className="space-y-3">
          {[["google", "Continue with Google", Globe], ["github", "Continue with GitHub", Star], ["tiktok", "Continue with TikTok", Music2]].map(([id, label, Icon]) => (
            <button
              key={id}
              onClick={() => doAuth(id)}
              className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white py-2.5 text-[13px] font-semibold text-slate-700 transition hover:border-brand-400 hover:text-brand-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:text-white"
            >
              <Icon size={16} /> {label}
            </button>
          ))}
          <div className="flex items-center gap-3 py-1">
            <div className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
            <span className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">or with email</span>
            <div className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
          </div>
          <Field label="Full name">
            <Input placeholder="Alex Creator" value={name} onChange={(e) => setName(e.target.value)} />
          </Field>
          <Field label="Email">
            <Input placeholder="you@studio.com" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </Field>
          <Button className="w-full" size="lg" icon={Mail} onClick={() => doAuth("email")}>
            {authMode === "signin" ? "Sign in with email" : "Create account"}
          </Button>
          <p className="text-center text-[11px] text-slate-400">
            {authMode === "signin" ? "New to CreatorHub?" : "Already have an account?"}{" "}
            <button
              onClick={() => setAuthMode((m) => (m === "signin" ? "signup" : "signin"))}
              className="font-semibold text-brand-500 hover:underline"
            >
              {authMode === "signin" ? "Create an account" : "Sign in"}
            </button>
            <br />
            <span className="mt-1 inline-block">Protected by Firebase Auth-style security • SSO ready</span>
          </p>
        </div>
      </Modal>

      <Toasts toasts={store.toasts} />
    </div>
  );
}
