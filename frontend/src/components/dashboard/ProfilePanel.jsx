import { useState } from "react";
import { UserRound } from "lucide-react";

export function ProfilePanel({ user, onSaveProfile, saving }) {
  const [fullName, setFullName] = useState(user?.fullName || "");

  return (
    <section className="glass-card rounded-3xl px-4 py-4 md:px-5">
      <div className="mb-4 flex items-center gap-2">
        <div className="accent-pill rounded-xl p-2">
          <UserRound size={16} />
        </div>
        <h2 className="font-display text-lg font-semibold">User Profile</h2>
      </div>

      <div className="mb-3 space-y-2">
        <p className="text-xs uppercase tracking-[0.16em] text-soft">Connected Platforms</p>
        <div className="flex flex-wrap gap-2">
          {(user?.connectedPlatforms || []).length ? (
            user.connectedPlatforms.map((platform) => (
              <span
                key={`${platform.platform}-${platform.platformUserId}`}
                className="surface rounded-full px-3 py-1.5 text-xs"
              >
                {platform.platform.replaceAll("_", " ")}
              </span>
            ))
          ) : (
            <span className="text-sm text-soft">No platforms connected yet</span>
          )}
        </div>
      </div>

      <form
        className="space-y-3"
        onSubmit={async (event) => {
          event.preventDefault();
          await onSaveProfile(fullName);
        }}
      >
        <div>
          <label htmlFor="fullName" className="mb-1 block text-sm text-soft">
            Full Name
          </label>
          <input
            id="fullName"
            className="surface w-full rounded-xl px-3 py-2.5 outline-none transition focus:ring-2 focus:ring-[var(--accent-soft)]"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            placeholder="Your name"
            maxLength={120}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm text-soft">Email</label>
          <div className="surface rounded-xl px-3 py-2.5 text-sm text-soft">{user?.email}</div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[#051120] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {saving ? "Saving..." : "Save Profile"}
        </button>
      </form>
    </section>
  );
}
