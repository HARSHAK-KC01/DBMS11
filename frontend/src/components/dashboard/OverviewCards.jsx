import { motion } from "framer-motion";
import { Activity, Eye, TrendingUp, Users } from "lucide-react";
import { formatCompactNumber, formatPercent } from "../../utils/formatters";

export function OverviewCards({ overview }) {
  const stats = [
    {
      id: "followers",
      label: "Total Followers",
      value: formatCompactNumber(overview?.totalFollowers ?? 0),
      icon: Users,
    },
    {
      id: "engagement",
      label: "Engagement Rate",
      value: formatPercent(overview?.engagementRate ?? 0),
      icon: Activity,
    },
    {
      id: "impressions",
      label: "Impressions",
      value: formatCompactNumber(overview?.impressions ?? 0),
      icon: Eye,
    },
    {
      id: "reach",
      label: "Reach",
      value: formatCompactNumber(overview?.reach ?? 0),
      icon: TrendingUp,
    },
  ];

  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item, index) => {
        const Icon = item.icon;
        return (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.06 }}
            className="glass-card rounded-2xl px-4 py-5"
          >
            <div className="mb-4 inline-flex rounded-xl accent-pill p-2">
              <Icon size={18} />
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-soft">{item.label}</p>
            <p className="mt-2 font-display text-3xl font-semibold tracking-tight">{item.value}</p>
          </motion.article>
        );
      })}
    </section>
  );
}
