import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Shield, Users, CreditCard, BarChart3, AlertTriangle, DollarSign, TrendingUp, Search,
  UserPlus, Ban, CheckCircle2, Crown, Filter,
} from "lucide-react";
import { useStore } from "../lib/store.jsx";
import {
  ToolHeader, Card, Badge, Button, Tabs, Stat, BarChart, Progress, PanelTitle, Input, cn,
} from "../components/ui.jsx";
import { ADMIN_USERS, MODERATION_QUEUE, REVENUE_SERIES, SIGNUP_SERIES, GROWTH_SERIES } from "../lib/data.js";

const TABS = [
  { id: "overview", label: "Analytics", emoji: "📊" },
  { id: "users", label: "Users", emoji: "👥" },
  { id: "subscriptions", label: "Subscriptions", emoji: "💳" },
  { id: "moderation", label: "Moderation", emoji: "🛡️" },
];

const PLAN_COLORS = { free: "slate", pro: "violet", enterprise: "amber" };
const STATUS_COLORS = { active: "emerald", past_due: "rose", trialing: "sky" };

export default function Admin() {
  const store = useStore();
  const [tab, setTab] = useState("overview");
  const [search, setSearch] = useState("");
  const [dismissed, setDismissed] = useState([]);

  const users = ADMIN_USERS.filter(
    (u) => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <ToolHeader
        eyebrow="Admin Panel"
        title="Platform operations & intelligence"
        desc="User management, subscription oversight, revenue analytics and AI-powered content moderation — the control room for the entire platform."
        icon={Shield}
        right={
          <div className="flex items-center gap-2">
            <Badge color="emerald">All systems operational</Badge>
            <Badge color="violet">v2.14.0</Badge>
          </div>
        }
      />

      <Tabs tabs={TABS} value={tab} onChange={setTab} />

      {tab === "overview" && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
            <Stat label="MRR" value="103000" prefix="$" delta="+12.4%" icon={DollarSign} spark={[42, 48, 45, 53, 61, 58, 67, 72, 78, 86, 94, 103]} />
            <Stat label="Total Users" value="48291" delta="+1,460" icon={Users} spark={SIGNUP_SERIES} />
            <Stat label="Paying Users" value="8412" delta="+624" icon={Crown} spark={[30, 35, 40, 48, 55, 61, 68, 76, 84, 92, 101, 112]} />
            <Stat label="Churn Rate" value="2.1" suffix="%" delta="-0.4%" icon={TrendingUp} spark={[4, 3.8, 3.4, 3.1, 2.9, 2.6, 2.4, 2.1]} />
            <Stat label="AI Spend (mo)" value="21400" prefix="$" delta="+8.2%" icon={BarChart3} spark={[8, 10, 11, 13, 15, 17, 19, 21]} />
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            <Card className="p-5 lg:col-span-2">
              <PanelTitle
                icon={DollarSign}
                title="Revenue growth"
                subtitle="Monthly recurring revenue (last 14 months, $K)"
                action={<Badge color="emerald" icon={TrendingUp}>+145% YoY</Badge>}
              />
              <div className="mt-4">
                <BarChart data={REVENUE_SERIES} labels={["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12", "M13", "M14"]} highlightIndex={13} height={180} />
              </div>
            </Card>

            <Card className="p-5">
              <PanelTitle icon={Users} title="Plan distribution" />
              <div className="mt-4 space-y-4">
                {[
                  ["Free", 72, "48,291 users", "slate"],
                  ["Pro", 22, "8,412 users", "violet"],
                  ["Enterprise", 6, "2,104 users", "amber"],
                ].map(([name, pct, count, color]) => (
                  <div key={name}>
                    <div className="mb-1.5 flex items-center justify-between text-[11.5px]">
                      <span className="font-semibold text-slate-700 dark:text-slate-200">{name}</span>
                      <span className="text-slate-400">{count} · {pct}%</span>
                    </div>
                    <Progress value={pct} color={color === "violet" ? "brand" : color === "amber" ? "amber" : "sky"} />
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-xl border border-emerald-500/25 bg-emerald-500/8 p-3.5">
                <p className="text-[11.5px] leading-relaxed text-slate-700 dark:text-slate-200">
                  <strong>💡 Insight:</strong> Free → Pro conversion is up 1.2pts since the daily credits limit was introduced. Keep the habit loop intact.
                </p>
              </div>
            </Card>
          </div>

          <Card className="p-5">
            <PanelTitle icon={BarChart3} title="Signups & engagement" subtitle="New accounts per month" />
            <div className="mt-4">
              <BarChart data={SIGNUP_SERIES} labels={["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12", "M13", "M14"]} highlightIndex={13} height={150} />
            </div>
          </Card>
        </div>
      )}

      {tab === "users" && (
        <Card className="p-5">
          <PanelTitle
            icon={Users}
            title="User management"
            subtitle={`${ADMIN_USERS.length} users shown of 48,291`}
            action={
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <Input placeholder="Search users…" value={search} onChange={(e) => setSearch(e.target.value)} className="w-56 pl-9" />
                </div>
                <Button size="sm" variant="outline" icon={UserPlus} onClick={() => store.toast("User invite sent ✓")}>Invite</Button>
              </div>
            }
          />
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-200/80 text-[10px] uppercase tracking-wider text-slate-400 dark:border-white/[0.07]">
                  <th className="pb-2.5 font-bold">User</th>
                  <th className="pb-2.5 font-bold">Plan</th>
                  <th className="pb-2.5 font-bold">Status</th>
                  <th className="pb-2.5 font-bold">Joined</th>
                  <th className="pb-2.5 font-bold">Generations</th>
                  <th className="pb-2.5 font-bold">Revenue</th>
                  <th className="pb-2.5 font-bold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-b border-slate-100 last:border-0 dark:border-white/[0.04]">
                    <td className="py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient text-[10px] font-bold text-white">
                          {u.name.split(" ").map((w) => w[0]).join("")}
                        </div>
                        <div>
                          <div className="text-[12px] font-semibold text-slate-800 dark:text-slate-100">{u.name}</div>
                          <div className="text-[10px] text-slate-400">{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3"><Badge color={PLAN_COLORS[u.plan]}>{u.plan}</Badge></td>
                    <td className="py-3"><Badge color={STATUS_COLORS[u.status]}>{u.status.replace("_", " ")}</Badge></td>
                    <td className="py-3 text-[11.5px] text-slate-500">{u.joined}</td>
                    <td className="py-3 text-[11.5px] font-semibold text-slate-700 dark:text-slate-200">{u.gens.toLocaleString()}</td>
                    <td className="py-3 text-[11.5px] font-semibold text-emerald-600 dark:text-emerald-400">{u.revenue}</td>
                    <td className="py-3">
                      <div className="flex gap-1.5">
                        <button onClick={() => store.toast(`Impersonating ${u.name} (demo)`)} className="rounded-lg border border-slate-200 px-2 py-1 text-[10px] font-semibold text-slate-500 transition hover:border-brand-400 hover:text-brand-600 dark:border-white/10">
                          View
                        </button>
                        <button onClick={() => store.toast(`${u.name} suspended (demo)`)} className="rounded-lg border border-rose-200 px-2 py-1 text-[10px] font-semibold text-rose-500 transition hover:bg-rose-500/10 dark:border-rose-500/25">
                          <Ban size={10} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {users.length === 0 && <p className="py-8 text-center text-[12px] text-slate-400">No users match your search.</p>}
          </div>
        </Card>
      )}

      {tab === "subscriptions" && (
        <div className="grid gap-5 lg:grid-cols-3">
          <Card className="p-5 lg:col-span-2">
            <PanelTitle icon={CreditCard} title="Subscription management" subtitle="Recent subscription events (Stripe webhook stream)" />
            <div className="mt-4 space-y-2">
              {[
                ["new", "Jamal Osei upgraded to Enterprise", "$299/mo", "2 minutes ago"],
                ["new", "Kenji Nakamura — Pro renewal", "$29/mo", "18 minutes ago"],
                ["warn", "Leo Martins — payment failed, retrying", "$29/mo", "1 hour ago"],
                ["new", "Aisha Bello — Enterprise annual", "$2,990/yr", "3 hours ago"],
                ["cancel", "Tom Becker cancelled Free trial", "—", "5 hours ago"],
                ["new", "Sofia Chen — Pro monthly", "$29/mo", "8 hours ago"],
              ].map(([type, text, amount, time], i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-center gap-3 rounded-xl border border-slate-200/80 p-3 dark:border-white/[0.07]"
                >
                  <div className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-lg",
                    type === "new" ? "bg-emerald-500/12 text-emerald-500" : type === "warn" ? "bg-amber-500/12 text-amber-500" : "bg-rose-500/12 text-rose-500"
                  )}>
                    {type === "new" ? <CheckCircle2 size={15} /> : type === "warn" ? <AlertTriangle size={15} /> : <Ban size={15} />}
                  </div>
                  <div className="flex-1">
                    <p className="text-[12px] font-semibold text-slate-800 dark:text-slate-100">{text}</p>
                    <p className="text-[10px] text-slate-400">{time}</p>
                  </div>
                  <Badge color={type === "new" ? "emerald" : type === "warn" ? "amber" : "rose"}>{amount}</Badge>
                </motion.div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <PanelTitle icon={DollarSign} title="Revenue by plan" />
            <div className="mt-4 space-y-4">
              {[
                ["Enterprise", 68, "$421K"],
                ["Pro", 28, "$173K"],
                ["Add-ons", 4, "$25K"],
              ].map(([name, pct, val]) => (
                <div key={name}>
                  <div className="mb-1.5 flex items-center justify-between text-[11.5px]">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">{name}</span>
                    <span className="text-slate-400">{val} ARR · {pct}%</span>
                  </div>
                  <Progress value={pct} color={name === "Enterprise" ? "amber" : name === "Pro" ? "brand" : "sky"} />
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-xl border border-brand-500/25 bg-brand-gradient-soft p-3.5">
              <p className="text-[11.5px] leading-relaxed text-slate-700 dark:text-slate-200">
                <strong>📈 Forecast:</strong> At current growth, MRR crosses <strong>$150K</strong> in Q2 2027.
              </p>
            </div>
          </Card>
        </div>
      )}

      {tab === "moderation" && (
        <Card className="p-5">
          <PanelTitle
            icon={AlertTriangle}
            title="Content moderation queue"
            subtitle="AI-flagged content awaiting human review"
            action={<Badge color="rose">{MODERATION_QUEUE.length - dismissed.length} pending</Badge>}
          />
          <div className="mt-4 space-y-2.5">
            {MODERATION_QUEUE.filter((m) => !dismissed.includes(m.id)).map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-xl border border-slate-200/80 p-4 dark:border-white/[0.07]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-500/12 text-rose-500">
                      <AlertTriangle size={16} />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge color="rose">{m.reason}</Badge>
                        <Badge color="slate">{m.type}</Badge>
                        <span className="text-[10.5px] text-slate-400">by {m.author} · {m.confidence}% confidence</span>
                      </div>
                      <p className="mt-1.5 max-w-xl text-[12px] italic text-slate-600 dark:text-slate-300">“{m.excerpt}”</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="xs" variant="outline" onClick={() => { setDismissed((d) => [...d, m.id]); store.toast("Content approved ✓"); }}>
                      Approve
                    </Button>
                    <Button size="xs" variant="danger" icon={Ban} onClick={() => { setDismissed((d) => [...d, m.id]); store.toast("Content removed and user warned"); }}>
                      Remove
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
            {MODERATION_QUEUE.length - dismissed.length === 0 && (
              <div className="py-10 text-center">
                <CheckCircle2 size={38} className="mx-auto text-emerald-500" />
                <p className="mt-3 text-[13px] font-semibold text-slate-600 dark:text-slate-300">Queue clear — great work! 🎉</p>
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}
