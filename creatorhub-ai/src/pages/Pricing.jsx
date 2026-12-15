import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CreditCard, Check, Sparkles, Zap, Crown, Building2, Star, ShieldCheck, ArrowRight,
} from "lucide-react";
import { useStore } from "../lib/store.jsx";
import { ToolHeader, Card, Badge, Button, Tabs, cn } from "../components/ui.jsx";

const PLANS = [
  {
    id: "free",
    name: "Free",
    icon: Zap,
    price: { monthly: 0, yearly: 0 },
    tagline: "For creators getting started",
    color: "from-slate-500 to-slate-600",
    features: [
      "25 AI generations per day",
      "Viral Idea Generator (3 ideas/day)",
      "Basic SEO titles & hashtags",
      "Trending Discovery (hourly updates)",
      "1 saved project",
      "Community access",
    ],
    missing: ["Unlimited generations", "Advanced SEO toolkit", "Competitor Analyzer", "API access"],
  },
  {
    id: "pro",
    name: "Pro",
    icon: Crown,
    price: { monthly: 29, yearly: 290 },
    tagline: "For serious growth-focused creators",
    color: "from-violet-600 to-indigo-600",
    popular: true,
    features: [
      "Unlimited AI generations",
      "All 17 AI tools & toolkits",
      "Advanced SEO + YouTube Toolkit",
      "Competitor Analyzer & Thumbnail AI",
      "Unlimited projects & history",
      "Advanced analytics & growth score",
      "Content Calendar with smart reminders",
      "Priority AI processing (2x faster)",
      "Daily viral idea briefings",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    icon: Building2,
    price: { monthly: 299, yearly: 2990 },
    tagline: "For teams, agencies & studios",
    color: "from-amber-500 to-orange-600",
    features: [
      "Everything in Pro",
      "Team collaboration (up to 20 seats)",
      "Full API access + webhooks",
      "White-label reports for clients",
      "Dedicated success manager",
      "Custom AI model fine-tuning",
      "SSO / SAML & advanced security",
      "99.9% uptime SLA",
    ],
  },
];

const FAQ = [
  ["Can I cancel anytime?", "Yes — cancel with one click in billing settings. Your plan stays active until the end of the billing period."],
  ["What AI models power CreatorHub AI?", "We run an ensemble of frontier models (GPT and Gemini class) with task-specific routing — idea generation, SEO and scripts use different specialized pipelines."],
  ["Do you offer refunds?", "We offer a 14-day money-back guarantee on all paid plans, no questions asked."],
  ["Is there a discount for annual billing?", "Yes — annual billing saves you ~17% (two months free) on Pro and Enterprise."],
  ["Can I upgrade from Free later?", "Absolutely. Your projects, history and streak carry over when you upgrade."],
];

export default function Pricing({ navigate }) {
  const store = useStore();
  const [cycle, setCycle] = useState("yearly");
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="space-y-8">
      <ToolHeader
        eyebrow="Plans & Billing"
        title="Invest in your creator career"
        desc="Start free, upgrade when you're ready to scale. All plans include the daily trend briefings that keep creators ahead of the algorithm."
        icon={CreditCard}
        right={
          <div className="glass flex items-center gap-2 rounded-2xl px-4 py-2.5">
            <ShieldCheck size={16} className="text-emerald-500" />
            <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              Stripe-powered billing<br /><span className="text-slate-400">Secure · Cancel anytime</span>
            </div>
          </div>
        }
      />

      <div className="flex justify-center">
        <Tabs
          tabs={[
            { id: "monthly", label: "Monthly" },
            { id: "yearly", label: "Yearly · save 17%" },
          ]}
          value={cycle}
          onChange={setCycle}
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {PLANS.map((plan, i) => {
          const isCurrent = store.plan === plan.id;
          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.45 }}
              className="relative"
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2">
                  <span className="rounded-full bg-brand-gradient px-4 py-1.5 text-[10.5px] font-extrabold uppercase tracking-wider text-white shadow-lg shadow-brand-600/40">
                    ⭐ Most popular
                  </span>
                </div>
              )}
              <Card
                hover
                className={cn(
                  "noise-card flex h-full flex-col p-6",
                  plan.popular && "border-brand-500/40 shadow-2xl shadow-brand-600/20 ring-1 ring-brand-500/30"
                )}
              >
                <div className={cn("mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg", plan.color)}>
                  <plan.icon size={21} />
                </div>
                <h3 className="font-display text-[19px] font-extrabold text-slate-900 dark:text-white">{plan.name}</h3>
                <p className="mt-1 text-[12px] text-slate-500 dark:text-slate-400">{plan.tagline}</p>

                <div className="mt-5 flex items-end gap-1.5">
                  <span className="font-display text-[42px] font-extrabold leading-none text-slate-900 dark:text-white">
                    ${cycle === "yearly" ? Math.round(plan.price.yearly / 12) : plan.price.monthly}
                  </span>
                  <span className="pb-1 text-[12.5px] text-slate-400">/month</span>
                </div>
                {cycle === "yearly" && plan.price.yearly > 0 && (
                  <p className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">
                    Billed ${plan.price.yearly}/year — save ${(plan.price.monthly * 12 - plan.price.yearly).toFixed(0)}
                  </p>
                )}
                {plan.price.monthly === 0 && <p className="mt-1 text-[11px] text-slate-400">Free forever · no credit card</p>}

                <Button
                  className="mt-5 w-full"
                  size="lg"
                  variant={plan.popular ? "primary" : "outline"}
                  icon={isCurrent ? Check : ArrowRight}
                  disabled={isCurrent}
                  onClick={() => {
                    store.upgradePlan(plan.id);
                  }}
                >
                  {isCurrent ? "Current plan" : plan.id === "free" ? "Start for free" : `Upgrade to ${plan.name}`}
                </Button>

                <div className="mt-6 flex-1">
                  <div className="mb-2.5 text-[10.5px] font-bold uppercase tracking-wider text-slate-400">What's included</div>
                  <ul className="space-y-2">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-[12px] leading-relaxed text-slate-600 dark:text-slate-300">
                        <Check size={14} className="mt-0.5 shrink-0 text-emerald-500" strokeWidth={3} />
                        {f}
                      </li>
                    ))}
                    {(plan.missing || []).map((f) => (
                      <li key={f} className="flex items-start gap-2 text-[12px] leading-relaxed text-slate-300 line-through dark:text-slate-600">
                        <span className="mt-0.5 shrink-0 text-slate-300 dark:text-slate-600">✕</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Trust bar */}
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-2xl border border-slate-200/80 bg-white/60 px-6 py-4 dark:border-white/[0.07] dark:bg-white/[0.02]">
        {[
          ["48,291", "active creators"],
          ["4.9/5", "average rating"],
          ["12.4M", "ideas generated"],
          ["99.9%", "uptime"],
          ["14-day", "money-back guarantee"],
        ].map(([v, l]) => (
          <div key={l} className="text-center">
            <div className="font-display text-[17px] font-extrabold text-slate-900 dark:text-white">{v}</div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">{l}</div>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="mx-auto max-w-2xl">
        <h2 className="mb-4 text-center font-display text-[21px] font-extrabold text-slate-900 dark:text-white">
          Frequently asked questions
        </h2>
        <div className="space-y-2.5">
          {FAQ.map(([q, a], i) => (
            <Card key={q} className="overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                className="flex w-full items-center justify-between px-5 py-4 text-left"
              >
                <span className="text-[13px] font-bold text-slate-800 dark:text-slate-100">{q}</span>
                <span className={cn("text-slate-400 transition-transform", openFaq === i && "rotate-45")}>＋</span>
              </button>
              {openFaq === i && (
                <motion.p
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  className="px-5 pb-4 text-[12px] leading-relaxed text-slate-500 dark:text-slate-400"
                >
                  {a}
                </motion.p>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
