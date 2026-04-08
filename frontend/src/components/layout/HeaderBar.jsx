import { motion } from "framer-motion";
import { Bell, LogOut, Moon, RefreshCcw, SunMedium } from "lucide-react";

export function HeaderBar({
  user,
  theme,
  onToggleTheme,
  onLogout,
  onRefresh,
  refreshing,
}) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card flex flex-wrap items-center justify-between gap-3 rounded-3xl px-5 py-4"
    >
      <div>
        <p className="text-xs uppercase tracking-[0.22em] text-soft">Socilytix v1.1</p>
        <h1 className="font-display text-2xl font-semibold">Welcome back, {user?.fullName}</h1>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onRefresh}
          className="surface inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-soft transition hover:text-[var(--text)]"
        >
          <RefreshCcw size={16} className={refreshing ? "animate-spin" : ""} />
          Refresh
        </button>
        <button
          type="button"
          onClick={onToggleTheme}
          className="surface inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-soft transition hover:text-[var(--text)]"
        >
          {theme === "DARK" ? <SunMedium size={16} /> : <Moon size={16} />}
          {theme === "DARK" ? "Light" : "Dark"}
        </button>
        <button
          type="button"
          className="surface inline-flex rounded-xl p-2 text-soft transition hover:text-[var(--text)]"
          aria-label="Notifications"
        >
          <Bell size={18} />
        </button>
        <button
          type="button"
          onClick={onLogout}
          className="inline-flex items-center gap-2 rounded-xl bg-red-500/10 px-3 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/15"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </motion.header>
  );
}
