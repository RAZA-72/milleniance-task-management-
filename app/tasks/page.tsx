"use client";

import { useState } from "react";
import Link from "next/link";

const BRAND = "rgb(108, 38, 124)";

const tagStyles: Record<string, { bg: string; color: string }> = {
  Design: { bg: "#EEEDFE", color: "#534AB7" },
  Dev: { bg: "#E6F1FB", color: "#185FA5" },
  QA: { bg: "#E1F5EE", color: "#0F6E56" },
  PM: { bg: "rgba(108,38,124,0.10)", color: BRAND },
};

const priorityStyles: Record<string, { bg: string; color: string; label: string }> = {
  high: { bg: "#FCEBEB", color: "#A32D2D", label: "High" },
  medium: { bg: "#FAEEDA", color: "#854F0B", label: "Medium" },
  low: { bg: "#EAF3DE", color: "#3B6D11", label: "Low" },
};

const statusStyles: Record<string, { bg: string; color: string; label: string }> = {
  todo: { bg: "#f0eaf4", color: "#888", label: "To Do" },
  "in-progress": { bg: "#E6F1FB", color: "#185FA5", label: "In Progress" },
  review: { bg: "#FAEEDA", color: "#854F0B", label: "In Review" },
  done: { bg: "rgba(108,38,124,0.10)", color: BRAND, label: "Done" },
};

const members = ["All", "Sara Reyes", "James Kim", "Lena Park", "Marcus O.", "Talia Webb"];
const categories = ["All", "Design", "Dev", "QA", "PM"];

type Task = {
  id: number;
  title: string;
  tag: string;
  assignee: string;
  assigneeInitials: string;
  assigneeColor: string;
  assigneeBg: string;
  due: string;
  priority: string;
  status: string;
  milestone: string;
  description: string;
};

const allTasks: Task[] = [
  { id: 1, title: "Finalize color tokens for dark mode", tag: "Design", assignee: "Lena Park", assigneeInitials: "LP", assigneeColor: "#0F6E56", assigneeBg: "#E1F5EE", due: "Jun 9", priority: "high", status: "in-progress", milestone: "Design System v2", description: "Update all semantic color tokens to support dark mode across components." },
  { id: 2, title: "Write unit tests for auth module", tag: "QA", assignee: "Talia Webb", assigneeInitials: "TW", assigneeColor: "#854F0B", assigneeBg: "#FAEEDA", due: "Jun 11", priority: "high", status: "todo", milestone: "QA & Testing", description: "Cover login, logout, and token refresh flows with Jest." },
  { id: 3, title: "Set up staging environment", tag: "Dev", assignee: "James Kim", assigneeInitials: "JK", assigneeColor: "#185FA5", assigneeBg: "#E6F1FB", due: "Jun 6", priority: "medium", status: "done", milestone: "API Integration", description: "Configure staging server with environment variables and CI pipeline hooks." },
  { id: 4, title: "Define API pagination strategy", tag: "Dev", assignee: "Marcus O.", assigneeInitials: "MO", assigneeColor: "#534AB7", assigneeBg: "#EEEDFE", due: "Jun 13", priority: "medium", status: "in-progress", milestone: "API Integration", description: "Decide between cursor-based and offset-based pagination for list endpoints." },
  { id: 5, title: "Create sprint retrospective deck", tag: "PM", assignee: "Sara Reyes", assigneeInitials: "SR", assigneeColor: "#6c267c", assigneeBg: "rgba(108,38,124,0.12)", due: "Jun 5", priority: "low", status: "done", milestone: "Beta Launch", description: "Compile team feedback and action items from sprint 7 retro session." },
  { id: 6, title: "Accessibility audit — form components", tag: "QA", assignee: "Talia Webb", assigneeInitials: "TW", assigneeColor: "#854F0B", assigneeBg: "#FAEEDA", due: "Jun 16", priority: "medium", status: "todo", milestone: "QA & Testing", description: "Audit all form elements for WCAG 2.1 AA compliance using axe and manual testing." },
  { id: 7, title: "Icon library migration to v3", tag: "Design", assignee: "Lena Park", assigneeInitials: "LP", assigneeColor: "#0F6E56", assigneeBg: "#E1F5EE", due: "Jun 18", priority: "low", status: "todo", milestone: "Design System v2", description: "Replace deprecated icon usages across all screens with updated v3 tokens." },
  { id: 8, title: "Database query optimization", tag: "Dev", assignee: "Marcus O.", assigneeInitials: "MO", assigneeColor: "#534AB7", assigneeBg: "#EEEDFE", due: "Jun 20", priority: "high", status: "review", milestone: "API Integration", description: "Profile slow queries and add appropriate indexes to reduce p95 latency." },
  { id: 9, title: "Onboarding flow copy review", tag: "PM", assignee: "Sara Reyes", assigneeInitials: "SR", assigneeColor: "#6c267c", assigneeBg: "rgba(108,38,124,0.12)", due: "Jun 22", priority: "low", status: "todo", milestone: "Beta Launch", description: "Review all onboarding screens for tone, clarity, and consistency with brand voice." },
  { id: 10, title: "End-to-end test suite for checkout", tag: "QA", assignee: "Talia Webb", assigneeInitials: "TW", assigneeColor: "#854F0B", assigneeBg: "#FAEEDA", due: "Jun 25", priority: "high", status: "todo", milestone: "QA & Testing", description: "Write Playwright tests covering the full checkout flow including edge cases." },
  { id: 11, title: "WebSocket connection stability fix", tag: "Dev", assignee: "James Kim", assigneeInitials: "JK", assigneeColor: "#185FA5", assigneeBg: "#E6F1FB", due: "Jun 28", priority: "high", status: "in-progress", milestone: "API Integration", description: "Investigate and fix reconnection logic causing dropped sessions after 30min." },
  { id: 12, title: "Responsive layout QA — mobile", tag: "QA", assignee: "Talia Webb", assigneeInitials: "TW", assigneeColor: "#854F0B", assigneeBg: "#FAEEDA", due: "Jul 2", priority: "medium", status: "todo", milestone: "Beta Launch", description: "Test all primary screens on iOS and Android across device sizes." },
];

const navLinks = [
  { href: "/", label: "◈ Dashboard" },
  { href: "/tasks", label: "☰ All Tasks" },
];

export default function TasksPage() {
  const [tasks, setTasks] = useState(allTasks);
  const [filterTag, setFilterTag] = useState("All");
  const [filterMember, setFilterMember] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", tag: "Dev", assignee: "James Kim", due: "", priority: "medium", status: "todo", milestone: "API Integration", description: "" });
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const filtered = tasks.filter((t) => {
    if (filterTag !== "All" && t.tag !== filterTag) return false;
    if (filterMember !== "All" && t.assignee !== filterMember) return false;
    if (filterStatus !== "All" && t.status !== filterStatus) return false;
    if (search && !t.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const toggleStatus = (id: number) => {
    setTasks((prev) => prev.map((t) => t.id === id ? { ...t, status: t.status === "done" ? "todo" : "done" } : t));
  };

  const addTask = () => {
    if (!newTask.title.trim()) return;
    const assigneeMap: Record<string, { initials: string; color: string; bg: string }> = {
      "Sara Reyes": { initials: "SR", color: "#6c267c", bg: "rgba(108,38,124,0.12)" },
      "James Kim": { initials: "JK", color: "#185FA5", bg: "#E6F1FB" },
      "Lena Park": { initials: "LP", color: "#0F6E56", bg: "#E1F5EE" },
      "Marcus O.": { initials: "MO", color: "#534AB7", bg: "#EEEDFE" },
      "Talia Webb": { initials: "TW", color: "#854F0B", bg: "#FAEEDA" },
    };
    const av = assigneeMap[newTask.assignee] || { initials: "?", color: "#888", bg: "#eee" };
    setTasks((prev) => [...prev, {
      id: Date.now(), ...newTask,
      assigneeInitials: av.initials, assigneeColor: av.color, assigneeBg: av.bg,
    }]);
    setShowModal(false);
    setNewTask({ title: "", tag: "Dev", assignee: "James Kim", due: "", priority: "medium", status: "todo", milestone: "API Integration", description: "" });
  };

  const inputStyle: React.CSSProperties = { width: "100%", padding: "7px 10px", fontSize: 13, border: "0.5px solid #ddd", borderRadius: 7, outline: "none", fontFamily: "system-ui, sans-serif", background: "#fafafa", boxSizing: "border-box" };
  const selectStyle: React.CSSProperties = { ...inputStyle, cursor: "pointer" };
  const labelStyle: React.CSSProperties = { fontSize: 12, color: "#888", marginBottom: 4, display: "block", fontWeight: 500 };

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
            const active = link.href === "/tasks";
            return (
              <Link key={link.href} href={link.href} style={{ display: "block", padding: "8px 12px", borderRadius: 8, marginBottom: 2, fontSize: 13, fontWeight: 500, textDecoration: "none", background: active ? "rgba(108,38,124,0.08)" : "transparent", color: active ? BRAND : "#555" }}>
                {link.label}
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

      {/* Main */}
      <div style={{ marginLeft: 200, padding: "2rem" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>

          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 600, color: "#1a1a1a", margin: 0 }}>All Tasks</h1>
              <p style={{ fontSize: 13, color: "#888", margin: "4px 0 0" }}>{filtered.length} tasks · Q2 2026</p>
            </div>
            <button onClick={() => setShowModal(true)} style={{ background: BRAND, color: "#fff", border: "none", borderRadius: 8, padding: "8px 18px", fontSize: 13, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
              + New Task
            </button>
          </div>

          {/* Filters */}
          <div style={{ background: "#fff", border: "0.5px solid #e8e2ec", borderRadius: 12, padding: "12px 16px", marginBottom: 16, display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔍 Search tasks..." style={{ ...inputStyle, width: 200, background: "#f8f6fa" }} />
            <select value={filterTag} onChange={(e) => setFilterTag(e.target.value)} style={{ ...selectStyle, width: 120 }}>
              {categories.map((c) => <option key={c}>{c}</option>)}
            </select>
            <select value={filterMember} onChange={(e) => setFilterMember(e.target.value)} style={{ ...selectStyle, width: 140 }}>
              {members.map((m) => <option key={m}>{m}</option>)}
            </select>
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} style={{ ...selectStyle, width: 140 }}>
              {["All", "todo", "in-progress", "review", "done"].map((s) => <option key={s} value={s}>{s === "All" ? "All Status" : statusStyles[s]?.label}</option>)}
            </select>
            {(filterTag !== "All" || filterMember !== "All" || filterStatus !== "All" || search) && (
              <button onClick={() => { setFilterTag("All"); setFilterMember("All"); setFilterStatus("All"); setSearch(""); }} style={{ fontSize: 12, color: "#999", background: "none", border: "none", cursor: "pointer", textDecoration: "underline" }}>
                Clear filters
              </button>
            )}
          </div>

          {/* Summary pills */}
          <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
            {Object.entries(statusStyles).map(([key, val]) => {
              const count = tasks.filter((t) => t.status === key).length;
              return (
                <button key={key} onClick={() => setFilterStatus(filterStatus === key ? "All" : key)} style={{ fontSize: 11, fontWeight: 500, padding: "4px 12px", borderRadius: 20, background: filterStatus === key ? val.color : val.bg, color: filterStatus === key ? "#fff" : val.color, border: "none", cursor: "pointer" }}>
                  {val.label} {count}
                </button>
              );
            })}
          </div>

          {/* Task table */}
          <div style={{ background: "#fff", border: "0.5px solid #e8e2ec", borderRadius: 12, overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "32px 1fr 90px 100px 90px 80px 100px", gap: 0, padding: "10px 16px", borderBottom: "0.5px solid #f0eaf4", fontSize: 11, fontWeight: 600, color: "#aaa", textTransform: "uppercase", letterSpacing: "0.04em" }}>
              <div />
              <div>Task</div>
              <div>Category</div>
              <div>Assignee</div>
              <div>Priority</div>
              <div>Due</div>
              <div>Status</div>
            </div>

            {filtered.length === 0 && (
              <div style={{ padding: "2rem", textAlign: "center", color: "#aaa", fontSize: 13 }}>No tasks match your filters.</div>
            )}

            {filtered.map((task, i) => {
              const tag = tagStyles[task.tag];
              const priority = priorityStyles[task.priority];
              const status = statusStyles[task.status];
              const isDone = task.status === "done";
              return (
                <div key={task.id} style={{ display: "grid", gridTemplateColumns: "32px 1fr 90px 100px 90px 80px 100px", gap: 0, padding: "11px 16px", borderBottom: i < filtered.length - 1 ? "0.5px solid #f8f4fa" : "none", alignItems: "center", transition: "background 0.1s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#fdf9ff")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <button onClick={() => toggleStatus(task.id)} style={{ width: 18, height: 18, borderRadius: 4, border: isDone ? "none" : "1.5px solid #ccc", background: isDone ? BRAND : "transparent", cursor: "pointer", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }}>
                    {isDone && <span style={{ color: "#fff", fontSize: 10 }}>✓</span>}
                  </button>
                  <div style={{ paddingRight: 8 }}>
                    <div onClick={() => setSelectedTask(task)} style={{ fontSize: 13, color: isDone ? "#aaa" : "#1a1a1a", textDecoration: isDone ? "line-through" : "none", cursor: "pointer", fontWeight: 500 }}>{task.title}</div>
                    <div style={{ fontSize: 11, color: "#bbb", marginTop: 1 }}>{task.milestone}</div>
                  </div>
                  <div><span style={{ fontSize: 10, fontWeight: 500, padding: "2px 8px", borderRadius: 20, background: tag.bg, color: tag.color }}>{task.tag}</span></div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ width: 22, height: 22, borderRadius: "50%", background: task.assigneeBg, color: task.assigneeColor, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 600, flexShrink: 0 }}>{task.assigneeInitials}</div>
                    <span style={{ fontSize: 11, color: "#666", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{task.assignee.split(" ")[0]}</span>
                  </div>
                  <div><span style={{ fontSize: 10, fontWeight: 500, padding: "2px 8px", borderRadius: 20, background: priority.bg, color: priority.color }}>{priority.label}</span></div>
                  <div style={{ fontSize: 12, color: isDone ? "#ccc" : "#888" }}>{task.due}</div>
                  <div><span style={{ fontSize: 10, fontWeight: 500, padding: "2px 8px", borderRadius: 20, background: status.bg, color: status.color }}>{status.label}</span></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Add Task Modal */}
      {showModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "#fff", borderRadius: 14, padding: "1.5rem", width: 460, boxShadow: "0 8px 32px rgba(108,38,124,0.12)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, color: "#1a1a1a", margin: 0 }}>New Task</h2>
              <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", fontSize: 18, cursor: "pointer", color: "#aaa", lineHeight: 1 }}>✕</button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div>
                <label style={labelStyle}>Title *</label>
                <input value={newTask.title} onChange={(e) => setNewTask({ ...newTask, title: e.target.value })} placeholder="Task title..." style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Description</label>
                <textarea value={newTask.description} onChange={(e) => setNewTask({ ...newTask, description: e.target.value })} placeholder="Brief description..." rows={2} style={{ ...inputStyle, resize: "none" }} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <div>
                  <label style={labelStyle}>Category</label>
                  <select value={newTask.tag} onChange={(e) => setNewTask({ ...newTask, tag: e.target.value })} style={selectStyle}>
                    {["Design", "Dev", "QA", "PM"].map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Priority</label>
                  <select value={newTask.priority} onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })} style={selectStyle}>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Assignee</label>
                  <select value={newTask.assignee} onChange={(e) => setNewTask({ ...newTask, assignee: e.target.value })} style={selectStyle}>
                    {["Sara Reyes", "James Kim", "Lena Park", "Marcus O.", "Talia Webb"].map((m) => <option key={m}>{m}</option>)}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Due Date</label>
                  <input type="date" value={newTask.due} onChange={(e) => setNewTask({ ...newTask, due: e.target.value })} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Status</label>
                  <select value={newTask.status} onChange={(e) => setNewTask({ ...newTask, status: e.target.value })} style={selectStyle}>
                    <option value="todo">To Do</option>
                    <option value="in-progress">In Progress</option>
                    <option value="review">In Review</option>
                    <option value="done">Done</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Milestone</label>
                  <select value={newTask.milestone} onChange={(e) => setNewTask({ ...newTask, milestone: e.target.value })} style={selectStyle}>
                    {["Design System v2", "API Integration", "Beta Launch", "QA & Testing"].map((m) => <option key={m}>{m}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: 8, marginTop: "1.25rem", justifyContent: "flex-end" }}>
              <button onClick={() => setShowModal(false)} style={{ padding: "8px 16px", border: "0.5px solid #ddd", borderRadius: 8, background: "none", fontSize: 13, cursor: "pointer", color: "#666" }}>Cancel</button>
              <button onClick={addTask} style={{ padding: "8px 20px", border: "none", borderRadius: 8, background: BRAND, color: "#fff", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>Add Task</button>
            </div>
          </div>
        </div>
      )}

      {/* Task Detail Drawer */}
      {selectedTask && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.2)", zIndex: 100 }} onClick={() => setSelectedTask(null)}>
          <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 360, background: "#fff", borderLeft: "0.5px solid #e8e2ec", padding: "1.5rem", overflowY: "auto" }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1.25rem" }}>
              <span style={{ fontSize: 10, fontWeight: 600, padding: "3px 10px", borderRadius: 20, background: tagStyles[selectedTask.tag]?.bg, color: tagStyles[selectedTask.tag]?.color }}>{selectedTask.tag}</span>
              <button onClick={() => setSelectedTask(null)} style={{ background: "none", border: "none", fontSize: 18, cursor: "pointer", color: "#aaa" }}>✕</button>
            </div>
            <h2 style={{ fontSize: 16, fontWeight: 600, color: "#1a1a1a", margin: "0 0 8px" }}>{selectedTask.title}</h2>
            <p style={{ fontSize: 13, color: "#777", lineHeight: 1.6, margin: "0 0 1.25rem" }}>{selectedTask.description || "No description provided."}</p>

            {[
              { label: "Milestone", value: selectedTask.milestone },
              { label: "Assignee", value: selectedTask.assignee },
              { label: "Due Date", value: selectedTask.due },
              { label: "Priority", value: priorityStyles[selectedTask.priority]?.label },
              { label: "Status", value: statusStyles[selectedTask.status]?.label },
            ].map((row) => (
              <div key={row.label} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: "0.5px solid #f0eaf4", fontSize: 13 }}>
                <span style={{ color: "#aaa" }}>{row.label}</span>
                <span style={{ color: "#1a1a1a", fontWeight: 500 }}>{row.value}</span>
              </div>
            ))}

            <button onClick={() => { toggleStatus(selectedTask.id); setSelectedTask(null); }} style={{ marginTop: "1.25rem", width: "100%", padding: "10px", background: selectedTask.status === "done" ? "#f0eaf4" : BRAND, color: selectedTask.status === "done" ? BRAND : "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>
              {selectedTask.status === "done" ? "Mark as To Do" : "Mark as Done"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}