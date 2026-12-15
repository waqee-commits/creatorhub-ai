import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  CalendarDays, Plus, Bell, Trash2, ChevronLeft, ChevronRight, Sparkles, Clock, CheckCircle2, GripVertical,
} from "lucide-react";
import { useStore } from "../lib/store.jsx";
import {
  ToolHeader, Card, Badge, Button, Field, Input, Select, Modal, Tabs, EmptyState, cn,
} from "../components/ui.jsx";

const VIEW_TABS = [
  { id: "month", label: "Month", emoji: "📅" },
  { id: "week", label: "Week", emoji: "🗓️" },
];

const TYPES = [
  { id: "video", label: "🎬 Long-form video", color: "from-violet-500 to-indigo-500" },
  { id: "short", label: "⚡ Short / Reel", color: "from-cyan-500 to-sky-500" },
  { id: "carousel", label: "🖼️ Carousel", color: "from-pink-500 to-rose-500" },
  { id: "live", label: "🔴 Live stream", color: "from-red-500 to-orange-500" },
  { id: "community", label: "💬 Community post", color: "from-emerald-500 to-teal-500" },
];

const TYPE_MAP = Object.fromEntries(TYPES.map((t) => [t.id, t]));

const isoLocal = (x) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;

const seedTasks = () => {
  const today = new Date();
  const d = (offset) => {
    const x = new Date(today);
    x.setDate(x.getDate() + offset);
    return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
  };
  return [
    { id: "t1", title: "AI Agents Explained — full video", type: "video", date: d(0), time: "18:00", reminder: true, platform: "YouTube", done: false },
    { id: "t2", title: "3 quick AI tips (Short)", type: "short", date: d(1), time: "12:30", reminder: true, platform: "TikTok", done: false },
    { id: "t3", title: "Carousel: 7 tools that feel illegal", type: "carousel", date: d(2), time: "09:00", reminder: false, platform: "Instagram", done: false },
    { id: "t4", title: "Q&A live: grow your channel", type: "live", date: d(3), time: "19:00", reminder: true, platform: "YouTube", done: false },
    { id: "t5", title: "Poll: next video topic?", type: "community", date: d(4), time: "15:00", reminder: false, platform: "YouTube", done: false },
    { id: "t6", title: "Behind the scenes reel", type: "short", date: d(-1), time: "17:00", reminder: false, platform: "Instagram", done: true },
    { id: "t7", title: "SEO deep dive video", type: "video", date: d(6), time: "18:00", reminder: true, platform: "YouTube", done: false },
  ];
};

export default function CalendarPage() {
  const store = useStore();
  const [view, setView] = useState("week");
  const [tasks, setTasks] = useState(seedTasks);
  const [modalOpen, setModalOpen] = useState(false);
  const [weekOffset, setWeekOffset] = useState(0);
  const [newTask, setNewTask] = useState({ title: "", type: "video", date: isoLocal(new Date()), time: "18:00", platform: "YouTube", reminder: true });
  const [dragId, setDragId] = useState(null);
  const [dragOverDay, setDragOverDay] = useState(null);

  const today = new Date();

  const weekDays = useMemo(() => {
    const start = new Date(today);
    start.setDate(start.getDate() - start.getDay() + 1 + weekOffset * 7);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start);
      d.setDate(d.getDate() + i);
      return d;
    });
  }, [weekOffset]);

  const monthDays = useMemo(() => {
    const first = new Date(today.getFullYear(), today.getMonth(), 1);
    const startPad = (first.getDay() + 6) % 7; // Monday-first
    return Array.from({ length: 35 }, (_, i) => {
      const d = new Date(first);
      d.setDate(i - startPad + 1);
      return d;
    });
  }, []);

  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const tasksFor = (d) => tasks.filter((t) => t.date === iso(d));

  const onDrop = (day) => {
    if (!dragId) return;
    setTasks((ts) => ts.map((t) => (t.id === dragId ? { ...t, date: iso(day) } : t)));
    setDragId(null);
    setDragOverDay(null);
    store.toast("Task rescheduled ✓");
  };

  const addTask = () => {
    if (!newTask.title.trim()) return;
    setTasks((ts) => [...ts, { ...newTask, id: "t" + Math.random().toString(36).slice(2), done: false }]);
    setModalOpen(false);
    store.toast(`“${newTask.title.slice(0, 30)}” added to your calendar ✓`);
    setNewTask({ ...newTask, title: "" });
    store.addXp(15);
  };

  const TaskChip = ({ task, compact = false }) => {
    const meta = TYPE_MAP[task.type] || TYPES[0];
    return (
      <div
        draggable
        onDragStart={() => setDragId(task.id)}
        onDragEnd={() => setDragId(null)}
        className={cn(
          "group cursor-grab rounded-xl border border-slate-200/80 bg-white p-2.5 transition-all hover:shadow-md active:cursor-grabbing dark:border-white/[0.07] dark:bg-white/[0.045]",
          dragId === task.id && "opacity-40",
          task.done && "opacity-55"
        )}
      >
        <div className="flex items-start gap-2">
          <GripVertical size={12} className="mt-0.5 shrink-0 text-slate-300 opacity-0 transition group-hover:opacity-100 dark:text-slate-600" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <div className={cn("h-2 w-2 shrink-0 rounded-full bg-gradient-to-r", meta.color)} />
              <span className={cn("truncate text-[11px] font-semibold text-slate-800 dark:text-slate-100", task.done && "line-through")}>
                {task.title}
              </span>
            </div>
            {!compact && (
              <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[9.5px] text-slate-400">
                <span className="flex items-center gap-0.5"><Clock size={9} /> {task.time}</span>
                <span>· {task.platform}</span>
                {task.reminder && <Bell size={9} className="text-brand-400" />}
                <button
                  onClick={() => setTasks((ts) => ts.map((t) => (t.id === task.id ? { ...t, done: !t.done } : t)))}
                  className={cn("ml-auto rounded-md px-1.5 py-0.5 text-[9px] font-bold transition", task.done ? "bg-emerald-500/15 text-emerald-500" : "bg-slate-500/10 text-slate-400 hover:text-slate-600")}
                >
                  {task.done ? "✓ done" : "mark done"}
                </button>
              </div>
            )}
          </div>
          <button
            onClick={() => setTasks((ts) => ts.filter((t) => t.id !== task.id))}
            className="shrink-0 rounded-md p-1 text-slate-300 opacity-0 transition hover:text-rose-500 group-hover:opacity-100 dark:text-slate-600"
          >
            <Trash2 size={11} />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <ToolHeader
        eyebrow="Content Calendar"
        title="Plan, schedule and ship consistently"
        desc="Monthly and weekly planning with drag-and-drop tasks, reminders and daily checklists. Creators who plan a week ahead publish 3.2x more consistently."
        icon={CalendarDays}
        right={
          <div className="flex items-center gap-2">
            <Button size="sm" icon={Plus} onClick={() => setModalOpen(true)}>New task</Button>
          </div>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs tabs={VIEW_TABS} value={view} onChange={setView} />
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" icon={ChevronLeft} onClick={() => setWeekOffset((w) => w - 1)} disabled={view !== "week"} />
          <span className="min-w-[150px] text-center text-[13px] font-bold text-slate-700 dark:text-slate-200">
            {view === "week"
              ? `${weekDays[0].toLocaleDateString("en-US", { month: "short", day: "numeric" })} – ${weekDays[6].toLocaleDateString("en-US", { month: "short", day: "numeric" })}`
              : today.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
          </span>
          <Button size="sm" variant="outline" icon={ChevronRight} onClick={() => setWeekOffset((w) => w + 1)} disabled={view !== "week"} />
          <Badge color="violet" icon={Sparkles}>{tasks.filter((t) => !t.done).length} tasks upcoming</Badge>
        </div>
      </div>

      {view === "week" ? (
        <div className="grid gap-3 md:grid-cols-7">
          {weekDays.map((day) => {
            const isToday = iso(day) === iso(today);
            return (
              <div
                key={iso(day)}
                onDragOver={(e) => { e.preventDefault(); setDragOverDay(iso(day)); }}
                onDragLeave={() => setDragOverDay((d) => (d === iso(day) ? null : d))}
                onDrop={() => onDrop(day)}
                className={cn(
                  "min-h-[190px] rounded-2xl border p-2.5 transition-all",
                  isToday ? "border-brand-500/50 bg-brand-500/5 shadow-lg shadow-brand-500/10" : "border-slate-200/80 bg-white/60 dark:border-white/[0.07] dark:bg-white/[0.02]",
                  dragOverDay === iso(day) && "drag-over"
                )}
              >
                <div className="mb-2 flex items-center justify-between px-1">
                  <div>
                    <div className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400">{day.toLocaleDateString("en-US", { weekday: "short" })}</div>
                    <div className={cn("font-display text-[15px] font-extrabold", isToday ? "text-brand-600 dark:text-brand-300" : "text-slate-700 dark:text-slate-200")}>
                      {day.getDate()}
                    </div>
                  </div>
                  {isToday && <Badge color="violet">Today</Badge>}
                </div>
                <div className="space-y-1.5">
                  {tasksFor(day).map((t) => <TaskChip key={t.id} task={t} />)}
                  {tasksFor(day).length === 0 && (
                    <button
                      onClick={() => { setNewTask((n) => ({ ...n, date: iso(day) })); setModalOpen(true); }}
                      className="flex w-full items-center justify-center rounded-xl border border-dashed border-slate-200 py-4 text-[10px] font-semibold text-slate-300 transition hover:border-brand-400 hover:text-brand-500 dark:border-white/10 dark:text-slate-600"
                    >
                      + add
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-7 gap-2">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
            <div key={d} className="text-center text-[10px] font-bold uppercase tracking-wider text-slate-400">{d}</div>
          ))}
          {monthDays.map((day) => {
            const inMonth = day.getMonth() === today.getMonth();
            const isToday = iso(day) === iso(today);
            return (
              <div
                key={iso(day)}
                onDragOver={(e) => { e.preventDefault(); setDragOverDay(iso(day)); }}
                onDragLeave={() => setDragOverDay((d) => (d === iso(day) ? null : d))}
                onDrop={() => onDrop(day)}
                className={cn(
                  "min-h-[104px] rounded-xl border p-2 transition-all",
                  inMonth ? "border-slate-200/80 bg-white/60 dark:border-white/[0.07] dark:bg-white/[0.02]" : "border-transparent bg-slate-100/40 opacity-50 dark:bg-white/[0.012]",
                  isToday && "border-brand-500/60 bg-brand-500/5 shadow-md shadow-brand-500/10",
                  dragOverDay === iso(day) && "drag-over"
                )}
              >
                <div className={cn("text-[10.5px] font-bold", isToday ? "text-brand-600 dark:text-brand-300" : "text-slate-400")}>{day.getDate()}</div>
                <div className="mt-1 space-y-1">
                  {tasksFor(day).slice(0, 2).map((t) => <TaskChip key={t.id} task={t} compact />)}
                  {tasksFor(day).length > 2 && (
                    <div className="text-[8.5px] font-semibold text-slate-400">+{tasksFor(day).length - 2} more</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Reminder banner */}
      <Card className="noise-card flex flex-wrap items-center justify-between gap-4 p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-gradient text-white">
            <Bell size={19} />
          </div>
          <div>
            <h3 className="text-[13.5px] font-bold text-slate-900 dark:text-white">Smart reminders are on</h3>
            <p className="text-[11.5px] text-slate-500 dark:text-slate-400">
              {tasks.filter((t) => t.reminder && !t.done).length} tasks have reminders — you'll be notified 1 hour before each posting slot.
            </p>
          </div>
        </div>
        <Button variant="outline" size="sm" icon={Sparkles} onClick={() => store.toast("AI auto-filled 3 open slots based on your best posting times ✓")}>
          Auto-fill best slots with AI
        </Button>
      </Card>

      {/* New task modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create calendar task">
        <div className="space-y-3.5">
          <Field label="Task title">
            <Input placeholder="e.g. Publish 'AI Agents' deep dive" value={newTask.title} onChange={(e) => setNewTask({ ...newTask, title: e.target.value })} />
          </Field>
          <Field label="Content type">
            <Select value={newTask.type} onChange={(e) => setNewTask({ ...newTask, type: e.target.value })}>
              {TYPES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
            </Select>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Date">
              <Input type="date" value={newTask.date} onChange={(e) => setNewTask({ ...newTask, date: e.target.value })} />
            </Field>
            <Field label="Time">
              <Input type="time" value={newTask.time} onChange={(e) => setNewTask({ ...newTask, time: e.target.value })} />
            </Field>
          </div>
          <Field label="Platform">
            <Select value={newTask.platform} onChange={(e) => setNewTask({ ...newTask, platform: e.target.value })}>
              {["YouTube", "TikTok", "Instagram", "Facebook", "Multi-platform"].map((p) => <option key={p} value={p}>{p}</option>)}
            </Select>
          </Field>
          <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200/80 p-3 dark:border-white/[0.07]">
            <input type="checkbox" checked={newTask.reminder} onChange={(e) => setNewTask({ ...newTask, reminder: e.target.checked })} className="h-4 w-4 accent-violet-600" />
            <span className="text-[12px] font-medium text-slate-700 dark:text-slate-200">Remind me 1 hour before</span>
          </label>
          <Button className="w-full" size="lg" icon={Plus} onClick={addTask}>Add to calendar</Button>
        </div>
      </Modal>
    </div>
  );
}
