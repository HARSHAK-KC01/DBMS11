import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import { formatNumber } from "../../utils/formatters";

export function PostInsights({ posts }) {
  const maxEngagement = Math.max(
    ...(posts?.map((post) => post.totalEngagement) || [1]),
    1
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-3xl px-4 py-4 md:px-6"
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-semibold">Post Insights</h2>
          <p className="text-sm text-soft">Best-performing content by engagement</p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full accent-pill px-2.5 py-1 text-xs font-medium">
          <Flame size={13} />
          Top Content
        </span>
      </div>

      <div className="space-y-3">
        {(posts || []).map((post, index) => {
          const width = Math.max((post.totalEngagement / maxEngagement) * 100, 8);
          return (
            <motion.article
              key={`${post.title}-${index}`}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.28, delay: index * 0.05 }}
              className="surface rounded-2xl p-4"
            >
              <div className="mb-2 flex items-start justify-between gap-3">
                <h3 className="font-medium leading-6">{post.title}</h3>
                <strong className="font-display text-sm">{formatNumber(post.totalEngagement)}</strong>
              </div>
              <div className="mb-3 h-2 rounded-full bg-white/5">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${width}%`,
                    background:
                      "linear-gradient(90deg, rgba(46,217,255,0.95), rgba(76,139,255,0.95))",
                  }}
                />
              </div>
              <div className="grid grid-cols-4 gap-2 text-xs text-soft">
                <span>Likes {formatNumber(post.likes)}</span>
                <span>Comments {formatNumber(post.comments)}</span>
                <span>Shares {formatNumber(post.shares)}</span>
                <span>Saves {formatNumber(post.saves)}</span>
              </div>
            </motion.article>
          );
        })}
      </div>
    </motion.section>
  );
}
