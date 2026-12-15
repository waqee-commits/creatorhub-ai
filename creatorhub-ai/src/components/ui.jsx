import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy, Sparkles, X, ArrowUpRight, Zap } from "lucide-react";

export const cn = (...c) => c.filter(Boolean).join(" ");

/* ─────────── Button ─────────── */
const BTN = {
  primary: "btn-primary text-white",
  secondary:
    "bg-slate-900 text-white dark:bg-white/[0.08] dark:text-slate-100 dark:hover:bg-white/[0.14] hover:bg-slate-800",
  outline:
    "border border-slate-200 bg-white text-slate-700 hover:border-brand-400 hover:text-brand-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-brand-500/50 dark:hover:text-white",
  ghost:
    "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/[0.07] dark:hover:text-white",
  danger: "bg-rose-500/10 text-rose-600 border border-rose-500/25 hover:bg-rose-500/20 dark:text-rose-300",
};
const SIZES = {
  xs: "px-2.5 py-1 text-xs gap-1",
  sm: "px-3.5 py-1.5 text-[13px] gap-1.5",
  md: "px-4 py-2.5 text-sm gap-2",
  lg: "px-6 py-3 text-[15px] gap-2",
};

export function Button({ variant = "primary", size = "md", icon: Icon, children, className, ...props }) {
  return (
    <button
      className={cn(
        "inline-flex select-none items-center justify-center rounded-xl font-semibold transition-all active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50",
        BTN[variant],
        SIZES[size],
        className
      )}
      {...props}
    >
      {Icon && <Icon size={size === "xs" ? 13 : 15} strokeWidth={2.4} />}
      {children}
    </button>
  );
}

/* ─────────── Badge / Chip ─────────── */
const BADGE = {
  violet: "bg-violet-500/12 text-violet-600 dark:text-violet-300",
  emerald: "bg-emerald-500/12 text-emerald-600 dark:text-emerald-300",
  amber: "bg-amber-500/14 text-amber-600 dark:text-amber-300",
  rose: "bg-rose-500/12 text-rose-600 dark:text-rose-300",
  sky: "bg-sky-500/12 text-sky-600 dark:text-sky-300",
  cyan: "bg-cyan-500/12 text-cyan-600 dark:text-cyan-300",
  slate: "bg-slate-500/12 text-slate-600 dark:text-slate-300",
  pink: "bg-pink-500/12 text-pink-600 dark:text-pink-300",
  indigo: "bg-indigo-500/12 text-indigo-600 dark:text-indigo-300",
  emeraldSolid: "bg-emerald-500 text-white",
};
export function Badge({ color = "violet", children, className, icon: Icon }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide",
        BADGE[color] || BADGE.violet,
        className
      )}
    >
      {Icon && <Icon size={11} strokeWidth={2.6} />}
      {children}
    </span>
  );
}

export function Chip({ active, children, onClick, className }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-all",
        active
          ? "border-transparent text-white shadow-md shadow-brand-600/25"
          : "border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-brand-500/40 dark:hover:text-white",
        className
      )}
      style={active ? { backgroundImage: "linear-gradient(92deg,#7c3aed,#6366f1)" } : undefined}
    >
      {children}
    </button>
  );
}

/* ─────────── Card ─────────── */
export function Card({ children, className, hover = false, ...props }) {
  return (
    <div
      className={cn(
        "glass rounded-2xl",
        hover && "card-hover",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function PanelTitle({ icon: Icon, title, subtitle, action, accent = "brand" }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="flex items-start gap-3">
        {Icon && (
          <div
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
              accent === "brand"
                ? "bg-brand-gradient text-white shadow-lg shadow-brand-600/25"
                : "bg-brand-gradient-soft text-brand-600 dark:text-brand-300"
            )}
          >
            <Icon size={18} strokeWidth={2.3} />
          </div>
        )}
        <div>
          <h3 className="font-display text-[15px] font-bold text-slate-900 dark:text-white">{title}</h3>
          {subtitle && <p className="mt-0.5 text-[12.5px] text-slate-500 dark:text-slate-400">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}

/* ─────────── Page header ─────────── */
export function ToolHeader({ eyebrow, title, desc, icon: Icon, right }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-white/[0.07] dark:bg-white/[0.03] mesh-glow">
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-500/10 blur-2xl animate-pulse-soft" />
      <div className="relative flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          {Icon && (
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-lg shadow-brand-600/30">
              <Icon size={22} strokeWidth={2.3} />
            </div>
          )}
          <div>
            {eyebrow && (
              <div className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600 dark:text-brand-300">
                <Sparkles size={11} /> {eyebrow}
              </div>
            )}
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-[27px]">
              {title}
            </h1>
            {desc && <p className="mt-1 max-w-2xl text-[13.5px] text-slate-500 dark:text-slate-400">{desc}</p>}
          </div>
        </div>
        {right}
      </div>
    </div>
  );
}

/* ─────────── Stat & CountUp ─────────── */
export function CountUp({ value, duration = 1200, prefix = "", suffix = "", decimals = 0 }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const target = Number(String(value).replace(/[^0-9.]/g, "")) || 0;
    let raf, start;
    const step = (t) => {
      if (!start) start = t;
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(target * eased);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);
  return (
    <span ref={ref}>
      {prefix}
      {decimals > 0 ? display.toFixed(decimals) : Math.round(display).toLocaleString()}
      {suffix}
    </span>
  );
}

export function Stat({ label, value, delta, icon: Icon, spark, suffix = "", prefix = "" }) {
  const up = typeof delta === "string" ? !delta.startsWith("-") : true;
  return (
    <Card hover className="p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-1.5 font-display text-2xl font-extrabold text-slate-900 dark:text-white">
            <CountUp value={value} prefix={prefix} suffix={suffix} />
          </p>
          {delta && (
            <p className={cn("mt-1 text-[11.5px] font-semibold", up ? "text-emerald-600 dark:text-emerald-400" : "text-rose-500")}>
              {up ? "▲" : "▼"} {String(delta).replace(/^[+-]/, "")} <span className="font-normal text-slate-400 dark:text-slate-500">vs last week</span>
            </p>
          )}
        </div>
        <div className="flex flex-col items-end gap-2">
          {Icon && (
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient-soft text-brand-600 dark:text-brand-300">
              <Icon size={16} strokeWidth={2.3} />
            </div>
          )}
          {spark && <Sparkline data={spark} />}
        </div>
      </div>
    </Card>
  );
}

/* ─────────── Charts (pure SVG) ─────────── */
export function Sparkline({ data = [], color = "#8b5cf6", height = 30, width = 90 }) {
  const max = Math.max(...data, 1), min = Math.min(...data, 0);
  const pts = data
    .map((d, i) => `${(i / (data.length - 1)) * width},${height - ((d - min) / (max - min || 1)) * (height - 4) - 2}`)
    .join(" ");
  return (
    <svg width={width} height={height} className="overflow-visible">
      <defs>
        <linearGradient id={`sg-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline points={`0,${height} ${pts} ${width},${height}`} fill={`url(#sg-${color.replace("#", "")})`} stroke="none" />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BarChart({ data = [], labels = [], color = "#8b5cf6", height = 140, highlightIndex = -1 }) {
  const max = Math.max(...data, 1);
  return (
    <div className="flex items-end gap-2" style={{ height }}>
      {data.map((d, i) => (
        <div key={i} className="group flex flex-1 flex-col items-center gap-1.5">
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: `${Math.max(6, (d / max) * (height - 26))}px` }}
            transition={{ delay: i * 0.045, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "w-full rounded-t-lg transition-all group-hover:opacity-100",
              i === highlightIndex ? "shadow-lg shadow-brand-500/30" : "opacity-80"
            )}
            style={{ backgroundImage: i === highlightIndex ? "linear-gradient(180deg,#a78bfa,#7c3aed)" : `linear-gradient(180deg,${color}cc,${color}77)` }}
            title={String(d)}
          />
          {labels[i] && (
            <span className="text-[9.5px] font-medium text-slate-400 dark:text-slate-500">{labels[i]}</span>
          )}
        </div>
      ))}
    </div>
  );
}

export function GaugeRing({ value = 75, size = 116, stroke = 10, label, sublabel, color = "#8b5cf6" }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeWidth={stroke} className="text-slate-200 dark:text-white/[0.07]" />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: circ - (value / 100) * circ }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute text-center">
        <div className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
          <CountUp value={value} suffix="%" />
        </div>
        {label && <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">{label}</div>}
        {sublabel && <div className="text-[9.5px] text-slate-400">{sublabel}</div>}
      </div>
    </div>
  );
}

export function Progress({ value = 50, color = "brand", className }) {
  const map = {
    brand: "bg-brand-gradient",
    emerald: "bg-gradient-to-r from-emerald-400 to-emerald-500",
    amber: "bg-gradient-to-r from-amber-400 to-orange-500",
    rose: "bg-gradient-to-r from-rose-400 to-rose-500",
    sky: "bg-gradient-to-r from-sky-400 to-cyan-500",
  };
  return (
    <div className={cn("h-2 w-full overflow-hidden rounded-full bg-slate-200/70 dark:bg-white/[0.08]", className)}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={cn("h-full rounded-full", map[color] || map.brand)}
      />
    </div>
  );
}

/* ─────────── Tabs (segmented) ─────────── */
export function Tabs({ tabs, value, onChange, className }) {
  return (
    <div className={cn("seg flex-wrap", className)}>
      {tabs.map((t) => (
        <button key={t.id} onClick={() => onChange(t.id)} className={cn("seg-btn", value === t.id && "active")}>
          {t.emoji && <span className="mr-1">{t.emoji}</span>}
          {t.label}
        </button>
      ))}
    </div>
  );
}

/* ─────────── Form fields ─────────── */
export function Field({ label, hint, children, className }) {
  return (
    <label className={cn("block", className)}>
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-[11.5px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{label}</span>
        {hint && <span className="text-[10.5px] text-slate-400">{hint}</span>}
      </div>
      {children}
    </label>
  );
}
export function Input({ className, ...props }) {
  return <input className={cn("input", className)} {...props} />;
}
export function Textarea({ className, rows = 3, ...props }) {
  return <textarea rows={rows} className={cn("input resize-none leading-relaxed", className)} {...props} />;
}
export function Select({ className, children, ...props }) {
  return (
    <select className={cn("input cursor-pointer appearance-none pr-8", className)} {...props}>
      {children}
    </select>
  );
}

/* ─────────── Copy button ─────────── */
export function CopyButton({ text, label = "Copy", className }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard?.writeText(typeof text === "string" ? text : JSON.stringify(text, null, 2)).catch(() => {});
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      }}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-500 transition hover:border-brand-400 hover:text-brand-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300 dark:hover:text-white",
        className
      )}
    >
      {copied ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
      {copied ? "Copied!" : label}
    </button>
  );
}

/* ─────────── Modal ─────────── */
export function Modal({ open, onClose, title, children, width = "max-w-lg" }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={cn("glass w-full rounded-2xl p-6 shadow-2xl", width)}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
              <button onClick={onClose} className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-white">
                <X size={18} />
              </button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─────────── Misc ─────────── */
export function EmptyState({ icon: Icon = Sparkles, title, desc, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300/70 px-6 py-12 text-center dark:border-white/10">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient-soft text-brand-600 dark:text-brand-300">
        <Icon size={22} />
      </div>
      <p className="font-display text-[15px] font-bold text-slate-800 dark:text-slate-100">{title}</p>
      {desc && <p className="mt-1 max-w-sm text-[12.5px] text-slate-500 dark:text-slate-400">{desc}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function GeneratingOverlay({ label = "Generating with CreatorHub AI" }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-slate-200/70 bg-white/60 px-6 py-14 dark:border-white/[0.07] dark:bg-white/[0.02]">
      <div className="relative">
        <div className="h-14 w-14 animate-spin-slow rounded-2xl bg-brand-gradient shadow-lg shadow-brand-600/30" />
        <Sparkles className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white" size={20} />
      </div>
      <div className="w-64">
        <div className="shimmer h-2 rounded-full" />
      </div>
      <p className="text-[13px] font-medium text-slate-500 dark:text-slate-400">{label}…</p>
    </div>
  );
}

export function ScorePill({ score }) {
  const color = score >= 85 ? "emerald" : score >= 70 ? "amber" : "rose";
  return (
    <Badge color={color} icon={score >= 85 ? Zap : ArrowUpRight}>
      Score {score}
    </Badge>
  );
}

export function LinkA({ children, onClick, className }) {
  return (
    <button onClick={onClick} className={cn("inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand-600 transition hover:text-brand-500 dark:text-brand-300 dark:hover:text-brand-200", className)}>
      {children} <ArrowUpRight size={13} />
    </button>
  );
}

export function Marquee({ children }) {
  return <div className="marquee w-full overflow-hidden">{children}</div>;
}

export function Toasts({ toasts }) {
  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-[200] flex flex-col gap-2">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: 60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 30, scale: 0.95 }}
            className={cn(
              "pointer-events-auto flex items-center gap-2.5 rounded-xl border px-4 py-3 text-[13px] font-semibold shadow-2xl backdrop-blur-xl",
              t.type === "error"
                ? "border-rose-500/30 bg-rose-500/90 text-white"
                : t.type === "info"
                ? "border-white/10 bg-slate-900/95 text-white"
                : "border-emerald-500/30 bg-emerald-500/95 text-white"
            )}
          >
            {t.type === "success" ? <Check size={15} /> : <Sparkles size={15} />}
            {t.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
