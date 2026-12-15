import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";

const StoreCtx = createContext(null);
export const useStore = () => useContext(StoreCtx);

const LS_KEY = "creatorhub_state_v1";
const todayKey = () => new Date().toDateString();

function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return null;
}

export function StoreProvider({ children }) {
  const saved = useMemo(loadState, []);

  // ── Theme ────────────────────────────────────────────────
  const [theme, setTheme] = useState(saved?.theme || "dark");
  useEffect(() => {
    const html = document.documentElement;
    if (theme === "dark") html.classList.add("dark");
    else html.classList.remove("dark");
  }, [theme]);

  // ── Auth (simulated Firebase/Clerk) ──────────────────────
  const [user, setUser] = useState(saved?.user || null);
  const [plan, setPlan] = useState(saved?.plan || "free");

  // ── Daily credits (free plan limiter) ────────────────────
  const [credits, setCredits] = useState(
    saved?.credits?.date === todayKey() ? saved.credits : { date: todayKey(), used: 0, limit: 25 }
  );

  // ── Projects + history (simulated Postgres tables) ───────
  const [projects, setProjects] = useState(saved?.projects || []);
  const [history, setHistory] = useState(saved?.history || []);
  const [streak, setStreak] = useState(saved?.streak ?? 12);
  const [xp, setXp] = useState(saved?.xp ?? 2480);
  const [challengeDone, setChallengeDone] = useState(saved?.challengeDone || []);

  // ── Toasts ───────────────────────────────────────────────
  const [toasts, setToasts] = useState([]);
  const toast = useCallback((message, type = "success") => {
    const id = Math.random().toString(36).slice(2);
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3600);
  }, []);

  // ── Persist ──────────────────────────────────────────────
  useEffect(() => {
    localStorage.setItem(
      LS_KEY,
      JSON.stringify({ theme, user, plan, credits, projects, history, streak, xp, challengeDone })
    );
  }, [theme, user, plan, credits, projects, history, streak, xp, challengeDone]);

  // ── Actions ──────────────────────────────────────────────
  const signIn = useCallback(
    (name, email, provider = "email") => {
      const u = {
        name: name || "Alex Creator",
        email: email || "alex@creatorhub.ai",
        provider,
        avatar: (name || "Alex Creator")
          .split(" ")
          .map((w) => w[0])
          .join("")
          .slice(0, 2)
          .toUpperCase(),
        joined: new Date().toISOString().slice(0, 10),
      };
      setUser(u);
      toast(`Welcome${name ? ", " + name.split(" ")[0] : ""}! Your workspace is ready 🎉`);
    },
    [toast]
  );

  const signOut = useCallback(() => {
    setUser(null);
    toast("Signed out — see you soon!", "info");
  }, [toast]);

  const spendCredits = useCallback(
    (n = 1) => {
      if (plan !== "free") return true;
      if (credits.date !== todayKey()) {
        setCredits({ date: todayKey(), used: n, limit: 25 });
        return true;
      }
      if (credits.used + n > credits.limit) return false;
      setCredits((c) => ({ ...c, used: c.used + n }));
      return true;
    },
    [plan, credits]
  );

  const saveProject = useCallback(
    (item) => {
      setProjects((p) => [{ ...item, id: item.id || Math.random().toString(36).slice(2), savedAt: new Date().toISOString() }, ...p].slice(0, 40));
      toast("Saved to your projects ✓");
    },
    [toast]
  );

  const removeProject = useCallback((id) => setProjects((p) => p.filter((x) => x.id !== id)), []);

  const pushHistory = useCallback((tool, query) => {
    setHistory((h) => [{ id: Math.random().toString(36).slice(2), tool, query, at: Date.now() }, ...h].slice(0, 24));
  }, []);

  const addXp = useCallback((amount) => setXp((x) => x + amount), []);

  const toggleChallenge = useCallback(
    (id, amount) => {
      setChallengeDone((c) => {
        const has = c.includes(id);
        if (has) return c.filter((x) => x !== id);
        addXp(amount);
        return [...c, id];
      });
    },
    [addXp]
  );

  const upgradePlan = useCallback(
    (newPlan) => {
      setPlan(newPlan);
      toast(
        newPlan === "free" ? "Switched to Free plan" : `Welcome to ${newPlan === "pro" ? "Pro" : "Enterprise"}! All limits unlocked 🚀`,
        "success"
      );
    },
    [toast]
  );

  const value = {
    theme,
    toggleTheme: () => setTheme((t) => (t === "dark" ? "light" : "dark")),
    user,
    signIn,
    signOut,
    plan,
    upgradePlan,
    credits,
    spendCredits,
    projects,
    saveProject,
    removeProject,
    history,
    pushHistory,
    streak,
    xp,
    addXp,
    challengeDone,
    toggleChallenge,
    toasts,
    toast,
  };

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}
