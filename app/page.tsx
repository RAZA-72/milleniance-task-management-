"use client";

import { useState } from "react";
import Link from "next/link";

const BRAND = "rgb(108, 38, 124)";

const milestones = [
  { name: "Design System v2", status: "done", progress: 100, done: 18, total: 18, date: "Jun 1" },
  { name: "API Integration", status: "on-track", progress: 68, done: 11, total: 16, date: "Jun 20" },
  { name: "Beta Launch", status: "at-risk", progress: 38, done: 5, total: 13, date: "Jul 5" },
  { name: "QA & Testing", status: "delayed", progress: 15, done: 2, total: 14, date: "Jul 18" },
];

const members = [
  { initials: "SR", name: "Sara Reyes", role: "Project Manager", tasks: 9, color: "#6c267c", bg: "rgba(108,38,124,0.12)" },
  { initials: "JK", name: "James Kim", role: "Lead Developer", tasks: 12, color: "#185FA5", bg: "#E6F1FB" },
  { initials: "LP", name: "Lena Park", role: "UI Designer", tasks: 8, color: "#0F6E56", bg: "#E1F5EE" },
  { initials: "MO", name: "Marcus O.", role: "Backend Dev", tasks: 11, color: "#534AB7", bg: "#EEEDFE" },
  { initials: "TW", name: "Talia Webb", role: "QA Engineer", tasks: 8, color: "#854F0B", bg: "#FAEEDA" },
];

const initialTasks = [
  { id: 1, title: "Finalize color tokens for dark mode", tag: "Design", tagClass: "design", assignee: "Lena Park", due: "Jun 9", done: false },
  { id: 2, title: "Write unit tests for auth module", tag: "QA", tagClass: "qa", assignee: "Talia Webb", due: "Jun 11", done: false },
  { id: 3, title: "Set up staging environment", tag: "Dev", tagClass: "dev", assignee: "James Kim", due: "Jun 6", done: true },
  { id: 4, title: "Define API pagination strategy", tag: "Dev", tagClass: "dev", assignee: "Marcus O.", due: "Jun 13", done: false },
  { id: 5, title: "Create sprint retrospective deck", tag: "PM", tagClass: "pm", assignee: "Sara Reyes", due: "Jun 5", done: true },
  { id: 6, title: "Accessibility audit — form components", tag: "QA", tagClass: "qa", assignee: "Talia Webb", due: "Jun 16", done: false },
];

const activity = [
  { color: BRAND, name: "Lena Park", text: 'completed "Button variants"', time: "2 hours ago" },
  { color: "#185FA5", name: "James Kim", text: "updated API milestone to 68%", time: "4 hours ago" },
  { color: "#854F0B", name: "Sara Reyes", text: "flagged Beta Launch as at risk", time: "Yesterday" },
  { color: "#3B6D11", name: "Talia Webb", text: "assigned 3 new QA tasks", time: "Yesterday" },
  { color: "#534AB7", name: "Marcus O.", text: "opened PR for pagination fix", time: "2 days ago" },
];

const statusBadge: Record<string, { label: string; bg: string; color: string }> = {
  done: { label: "Done", bg: "rgba(108,38,124,0.10)", color: BRAND },
  "on-track": { label: "On track", bg: "#EAF3DE", color: "#3B6D11" },
  "at-risk": { label: "At risk", bg: "#FAEEDA", color: "#854F0B" },
  delayed: { label: "Delayed", bg: "#FCEBEB", color: "#A32D2D" },
};

const tagStyles: Record<string, { bg: string; color: string }> = {
  design: { bg: "#EEEDFE", color: "#534AB7" },
  dev: { bg: "#E6F1FB", color: "#185FA5" },
  qa: { bg: "#E1F5EE", color: "#0F6E56" },
  pm: { bg: "rgba(108,38,124,0.10)", color: BRAND },
};

const navLinks = [
  { href: "/", label: "Dashboard" },
  { href: "/tasks", label: "All Tasks" },
];

export default function TeamDashboard() {
  const [tasks, setTasks] = useState(initialTasks);

  const toggleTask = (id: number) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const completedCount = tasks.filter((t) => t.done).length;
  const inProgress = 13;
  const overdue = 6;
  const total = 48;

  return (
    <div style={{ minHeight: "100vh", background: "#f8f6fa", fontFamily: "system-ui, sans-serif" }}>

      {/* Sidebar */}
      <div style={{ position: "fixed", top: 0, left: 0, width: 200, height: "100vh", background: "#fff", borderRight: "0.5px solid #e8e2ec", display: "flex", flexDirection: "column", zIndex: 10 }}>
        <div style={{ padding: "1.25rem 1rem 1rem", borderBottom: "0.5px solid #f0eaf4" }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: BRAND, letterSpacing: "-0.3px" }}>◈ TeamFlow</div>
          <div style={{ fontSize: 11, color: "#aaa", marginTop: 2 }}>Q2 2026</div>
        </div>
        <nav style={{ padding: "0.75rem 0.5rem", flex: 1 }}>
          {navLinks.map((link) => {
            const active = typeof window !== "undefined" && window.location.pathname === link.href;
            return (
              <Link key={link.href} href={link.href} style={{
                display: "block", padding: "8px 12px", borderRadius: 8, marginBottom: 2,
                fontSize: 13, fontWeight: 500, textDecoration: "none",
                background: active ? "rgba(108,38,124,0.08)" : "transparent",
                color: active ? BRAND : "#555",
              }}>
                {link.label === "Dashboard" ? "◈ " : "☰ "}{link.label}
              </Link>
            );
          })}
        </nav>
        <div style={{ padding: "1rem", borderTop: "0.5px solid #f0eaf4" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: "rgba(108,38,124,0.12)", color: BRAND, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 600 }}>SR</div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 500, color: "#1a1a1a" }}>Sara Reyes</div>
              <div style={{ fontSize: 10, color: "#aaa" }}>Project Manager</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div style={{ marginLeft: 200, padding: "2rem" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>

          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 600, color: "#1a1a1a", margin: 0 }}>Team Dashboard</h1>
              <p style={{ fontSize: 13, color: "#888", margin: "4px 0 0" }}>Q2 2026 · 6 members</p>
            </div>
            <Link href="/tasks" style={{
              background: BRAND, color: "#fff", border: "none", borderRadius: 8,
              padding: "8px 18px", fontSize: 13, fontWeight: 500, cursor: "pointer",
              display: "inline-flex", alignItems: "center", gap: 6, textDecoration: "none",
            }}>
              + New Task
            </Link>
          </div>

          {/* Metrics */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: "1.25rem" }}>
            {[
              { label: "Total Tasks", value: total, sub: "12 open this week", subColor: "#888" },
              { label: "Completed", value: completedCount + 24, sub: "↑ 4 from last week", subColor: "#3B6D11" },
              { label: "In Progress", value: inProgress, sub: "3 near deadline", subColor: "#888" },
              { label: "Overdue", value: overdue, sub: "↑ 2 from last week", subColor: "#A32D2D" },
            ].map((m) => (
              <div key={m.label} style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", border: "0.5px solid #e8e2ec" }}>
                <div style={{ fontSize: 12, color: "#999", marginBottom: 6 }}>{m.label}</div>
                <div style={{ fontSize: 24, fontWeight: 600, color: "#1a1a1a" }}>{m.value}</div>
                <div style={{ fontSize: 11, color: m.subColor, marginTop: 3 }}>{m.sub}</div>
              </div>
            ))}
          </div>

          {/* Milestones + Members */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
            <div style={{ background: "#fff", border: "0.5px solid #e8e2ec", borderRadius: 12, padding: "1rem 1.25rem" }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#1a1a1a", marginBottom: 12 }}>⚑ Milestones</div>
              {milestones.map((ms) => {
                const badge = statusBadge[ms.status];
                return (
                  <div key={ms.name} style={{ paddingBottom: 10, marginBottom: 10, borderBottom: "0.5px solid #f0eaf4" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                      <span style={{ fontSize: 13, fontWeight: 500, color: "#1a1a1a" }}>{ms.name}</span>
                      <span style={{ fontSize: 10, fontWeight: 500, padding: "2px 8px", borderRadius: 20, background: badge.bg, color: badge.color }}>{badge.label}</span>
                    </div>
                    <div style={{ height: 5, background: "#f0eaf4", borderRadius: 10, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${ms.progress}%`, background: BRAND, borderRadius: 10 }} />
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4, fontSize: 11, color: "#999" }}>
                      <span>{ms.done}/{ms.total} tasks</span><span>{ms.date}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ background: "#fff", border: "0.5px solid #e8e2ec", borderRadius: 12, padding: "1rem 1.25rem" }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#1a1a1a", marginBottom: 12 }}>◎ Team Members</div>
              {members.map((m) => (
                <div key={m.name} style={{ display: "flex", alignItems: "center", gap: 10, paddingBottom: 10, marginBottom: 10, borderBottom: "0.5px solid #f0eaf4" }}>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", background: m.bg, color: m.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600, flexShrink: 0 }}>{m.initials}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: "#1a1a1a" }}>{m.name}</div>
                    <div style={{ fontSize: 11, color: "#999" }}>{m.role}</div>
                  </div>
                  <span style={{ fontSize: 12, color: "#888" }}>{m.tasks} tasks</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Tasks */}
          <div style={{ background: "#fff", border: "0.5px solid #e8e2ec", borderRadius: 12, padding: "1rem 1.25rem", marginBottom: 12 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#1a1a1a" }}>✓ Recent Tasks</div>
              <Link href="/tasks" style={{ fontSize: 12, color: BRAND, textDecoration: "none", fontWeight: 500 }}>View all →</Link>
            </div>
            {tasks.map((task) => {
              const tag = tagStyles[task.tagClass];
              return (
                <div key={task.id} style={{ display: "flex", alignItems: "flex-start", gap: 10, paddingBottom: 10, marginBottom: 10, borderBottom: "0.5px solid #f0eaf4" }}>
                  <button onClick={() => toggleTask(task.id)} style={{ width: 18, height: 18, borderRadius: 4, border: task.done ? "none" : "1.5px solid #ccc", background: task.done ? BRAND : "transparent", cursor: "pointer", flexShrink: 0, marginTop: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }} aria-label={task.done ? "Mark incomplete" : "Mark complete"}>
                    {task.done && <span style={{ color: "#fff", fontSize: 11 }}>✓</span>}
                  </button>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, color: task.done ? "#aaa" : "#1a1a1a", textDecoration: task.done ? "line-through" : "none" }}>{task.title}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 3 }}>
                      <span style={{ fontSize: 10, fontWeight: 500, padding: "1px 7px", borderRadius: 20, background: tag.bg, color: tag.color }}>{task.tag}</span>
                      <span style={{ fontSize: 11, color: "#999" }}>{task.assignee}</span>
                    </div>
                  </div>
                  <span style={{ fontSize: 11, color: task.done ? "#ccc" : "#999", textDecoration: task.done ? "line-through" : "none", whiteSpace: "nowrap" }}>{task.due}</span>
                </div>
              );
            })}
          </div>

          {/* Bottom row */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div style={{ background: "#fff", border: "0.5px solid #e8e2ec", borderRadius: 12, padding: "1rem 1.25rem" }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#1a1a1a", marginBottom: 12 }}>◉ Task Breakdown</div>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <svg width="90" height="90" viewBox="0 0 90 90">
                  <circle cx="45" cy="45" r="34" fill="none" stroke="#f0eaf4" strokeWidth="12" />
                  <circle cx="45" cy="45" r="34" fill="none" stroke={BRAND} strokeWidth="12" strokeDasharray="213.63" strokeDashoffset="0" strokeLinecap="round" transform="rotate(-90 45 45)" />
                  <circle cx="45" cy="45" r="34" fill="none" stroke="#185FA5" strokeWidth="12" strokeDasharray="56.55 157.08" strokeDashoffset="-86" strokeLinecap="round" transform="rotate(-90 45 45)" />
                  <circle cx="45" cy="45" r="34" fill="none" stroke="#3B6D11" strokeWidth="12" strokeDasharray="34 179.63" strokeDashoffset="-142" strokeLinecap="round" transform="rotate(-90 45 45)" />
                  <circle cx="45" cy="45" r="34" fill="none" stroke="#A32D2D" strokeWidth="12" strokeDasharray="26 187.63" strokeDashoffset="-176" strokeLinecap="round" transform="rotate(-90 45 45)" />
                  <text x="45" y="50" textAnchor="middle" fontSize="13" fontWeight="600" fill="#1a1a1a">48</text>
                </svg>
                <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                  {[{ color: BRAND, label: "Completed", count: 29 }, { color: "#185FA5", label: "In Progress", count: 13 }, { color: "#3B6D11", label: "Open", count: 6 }, { color: "#A32D2D", label: "Overdue", count: 6 }].map((item) => (
                    <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12, color: "#666" }}>
                      <span style={{ width: 8, height: 8, borderRadius: "50%", background: item.color, display: "inline-block", flexShrink: 0 }} />
                      {item.label} — {item.count}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ background: "#fff", border: "0.5px solid #e8e2ec", borderRadius: 12, padding: "1rem 1.25rem" }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#1a1a1a", marginBottom: 12 }}>🔔 Recent Activity</div>
              {activity.map((a, i) => (
                <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: a.color, marginTop: 5, flexShrink: 0, display: "inline-block" }} />
                  <div style={{ fontSize: 12, color: "#666", lineHeight: 1.5 }}>
                    <span style={{ color: "#1a1a1a", fontWeight: 500 }}>{a.name}</span> {a.text}
                    <span style={{ display: "block", fontSize: 11, color: "#aaa" }}>{a.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}