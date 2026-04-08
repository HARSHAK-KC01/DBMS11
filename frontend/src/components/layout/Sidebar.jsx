import { motion } from "framer-motion";
import {
  BarChart3,
  ChartLine,
  FileBarChart2,
  PanelLeftClose,
  PanelLeftOpen,
  UserCircle2,
} from "lucide-react";

const modules = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "growth", label: "Growth", icon: ChartLine },
  { id: "posts", label: "Post Insights", icon: FileBarChart2 },
  { id: "profile", label: "Profile", icon: UserCircle2 },
];

export function Sidebar({ collapsed, setCollapsed, activeModule, onSelect }) {
  return (
    <motion.aside
      layout
      className="glass-card sticky top-4 hidden h-[calc(100vh-2rem)] rounded-3xl p-3 md:flex md:flex-col"
      style={{ width: collapsed ? 86 : 260 }}
    >
      <div className="mb-4 flex items-center justify-between px-2 py-3">
        {!collapsed && (
          <div>
            <p className="font-display text-xl font-semibold tracking-tight">Socilytix</p>
            <p className="text-xs text-soft">Smart Insights. Smarter Growth.</p>
          </div>
        )}
        <button
          type="button"
          onClick={() => setCollapsed((previous) => !previous)}
          className="surface rounded-xl p-2 text-soft transition hover:text-[var(--text)]"
        >
          {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
        </button>
      </div>

      <nav className="flex flex-1 flex-col gap-2">
        {modules.map((module, index) => {
          const Icon = module.icon;
          const active = activeModule === module.id;

          return (
            <motion.button
              key={module.id}
              type="button"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.05 * index }}
              onClick={() => onSelect(module.id)}
              className={`group flex items-center gap-3 rounded-2xl px-3 py-3 text-left text-sm transition ${
                active
                  ? "accent-pill neon-outline"
                  : "surface text-soft hover:text-[var(--text)]"
              }`}
            >
              <Icon size={18} />
              {!collapsed && <span className="font-medium">{module.label}</span>}
            </motion.button>
          );
        })}
      </nav>
    </motion.aside>
  );
}
