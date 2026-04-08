import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatNumber } from "../../utils/formatters";

const ranges = ["daily", "weekly", "monthly"];

export function GrowthChart({ growth, selectedRange, onRangeChange }) {
  const css = getComputedStyle(document.documentElement);
  const accent = css.getPropertyValue("--accent").trim() || "#2ed9ff";

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-3xl px-4 py-4 md:px-6"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-semibold">Growth Analytics</h2>
          <p className="text-sm text-soft">Track follower momentum in near real-time</p>
        </div>

        <div className="surface inline-flex rounded-xl p-1">
          {ranges.map((range) => (
            <button
              key={range}
              type="button"
              onClick={() => onRangeChange(range)}
              className={`rounded-lg px-3 py-1.5 text-sm capitalize transition ${
                selectedRange === range
                  ? "accent-pill"
                  : "text-soft hover:text-[var(--text)]"
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={growth?.points || []} margin={{ left: 0, right: 4, top: 10, bottom: 0 }}>
            <defs>
              <linearGradient id="growthGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor={accent} stopOpacity={0.5} />
                <stop offset="95%" stopColor={accent} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="4 4" stroke="rgba(140,150,170,0.2)" />
            <XAxis dataKey="label" tick={{ fill: "#8A96AD", fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis
              tick={{ fill: "#8A96AD", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={formatNumber}
            />
            <Tooltip
              contentStyle={{
                background: "rgba(8, 11, 18, 0.88)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 12,
              }}
              formatter={(value) => formatNumber(value)}
            />
            <Area
              type="monotone"
              dataKey="followers"
              stroke={accent}
              strokeWidth={2.3}
              fill="url(#growthGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.section>
  );
}
