import { BellDot } from "lucide-react";

export function NotificationPanel({ notifications }) {
  return (
    <section className="glass-card rounded-3xl px-4 py-4 md:px-5">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-display text-lg font-semibold">Notifications</h2>
        <BellDot size={17} className="text-soft" />
      </div>

      <div className="space-y-2.5">
        {(notifications || []).slice(0, 6).map((notification) => (
          <article key={notification.id} className="surface rounded-2xl px-3 py-3">
            <p className="mb-1 text-xs uppercase tracking-[0.16em] text-soft">
              {notification.type.replaceAll("_", " ")}
            </p>
            <p className="text-sm leading-6">{notification.message}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
