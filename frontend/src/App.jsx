import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { api } from "./api/client";
import { AuthPage } from "./components/auth/AuthPage";
import { GrowthChart } from "./components/dashboard/GrowthChart";
import { NotificationPanel } from "./components/dashboard/NotificationPanel";
import { OverviewCards } from "./components/dashboard/OverviewCards";
import { PostInsights } from "./components/dashboard/PostInsights";
import { ProfilePanel } from "./components/dashboard/ProfilePanel";
import { HeaderBar } from "./components/layout/HeaderBar";
import { Sidebar } from "./components/layout/Sidebar";
import { useAuth } from "./context/AuthContext";

const mobileModules = [
  { id: "overview", label: "Overview" },
  { id: "growth", label: "Growth" },
  { id: "posts", label: "Posts" },
  { id: "profile", label: "Profile" },
];

function DashboardApp() {
  const {
    token,
    user,
    theme,
    signOut,
    toggleTheme,
    updateProfile,
    refreshProfile,
  } = useAuth();

  const [activeModule, setActiveModule] = useState("overview");
  const [collapsed, setCollapsed] = useState(false);
  const [selectedRange, setSelectedRange] = useState("weekly");

  const [overview, setOverview] = useState(null);
  const [growth, setGrowth] = useState({ points: [] });
  const [posts, setPosts] = useState([]);
  const [notifications, setNotifications] = useState([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [saveBusy, setSaveBusy] = useState(false);
  const [error, setError] = useState("");

  const loadDashboardData = useCallback(
    async ({ silent = false } = {}) => {
      if (silent) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      try {
        const [overviewPayload, growthPayload, postsPayload, notificationsPayload] =
          await Promise.all([
            api.getOverview(token),
            api.getGrowth(token, selectedRange),
            api.getPosts(token, 5),
            api.getNotifications(token),
          ]);

        setOverview(overviewPayload);
        setGrowth(growthPayload || { points: [] });
        setPosts(postsPayload?.posts || []);
        setNotifications(notificationsPayload || []);
        setError("");
      } catch (fetchError) {
        setError(fetchError.message || "Unable to fetch dashboard data");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [token, selectedRange]
  );

  useEffect(() => {
    loadDashboardData();

    const timer = setInterval(() => {
      loadDashboardData({ silent: true });
    }, 30000);

    return () => clearInterval(timer);
  }, [loadDashboardData]);

  const visibleSections = useMemo(() => {
    return {
      showOverview: activeModule === "overview",
      showGrowth: activeModule === "overview" || activeModule === "growth",
      showPosts: activeModule === "overview" || activeModule === "posts",
      showProfile: activeModule === "overview" || activeModule === "profile",
    };
  }, [activeModule]);

  async function handleSaveProfile(fullName) {
    setSaveBusy(true);
    try {
      await updateProfile({ fullName });
      await refreshProfile();
    } catch (saveError) {
      setError(saveError.message || "Failed to save profile");
    } finally {
      setSaveBusy(false);
    }
  }

  return (
    <main className="mx-auto min-h-screen max-w-[1480px] px-3 py-4 md:px-6 md:py-5">
      <div className="flex gap-4">
        <Sidebar
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          activeModule={activeModule}
          onSelect={setActiveModule}
        />

        <section className="min-w-0 flex-1 space-y-4">
          <HeaderBar
            user={user}
            theme={theme}
            onToggleTheme={toggleTheme}
            onLogout={signOut}
            onRefresh={() => loadDashboardData({ silent: true })}
            refreshing={refreshing}
          />

          <div className="surface flex gap-2 overflow-x-auto rounded-2xl p-1 md:hidden">
            {mobileModules.map((module) => (
              <button
                key={module.id}
                type="button"
                onClick={() => setActiveModule(module.id)}
                className={`whitespace-nowrap rounded-xl px-3 py-1.5 text-sm transition ${
                  activeModule === module.id
                    ? "accent-pill"
                    : "text-soft hover:text-[var(--text)]"
                }`}
              >
                {module.label}
              </button>
            ))}
          </div>

          {error && (
            <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          )}

          {loading ? (
            <div className="glass-card flex items-center gap-3 rounded-3xl px-5 py-6 text-soft">
              <Loader2 className="animate-spin" size={18} />
              Loading your analytics workspace...
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid gap-4 lg:grid-cols-12"
            >
              <div
                className={`space-y-4 ${
                  visibleSections.showProfile ? "lg:col-span-8" : "lg:col-span-12"
                }`}
              >
                {visibleSections.showOverview && <OverviewCards overview={overview} />}
                {visibleSections.showGrowth && (
                  <GrowthChart
                    growth={growth}
                    selectedRange={selectedRange}
                    onRangeChange={setSelectedRange}
                  />
                )}
                {visibleSections.showPosts && <PostInsights posts={posts} />}
              </div>

              {visibleSections.showProfile && (
                <div className="space-y-4 lg:col-span-4">
                  <NotificationPanel notifications={notifications} />
                  <ProfilePanel
                    user={user}
                    onSaveProfile={handleSaveProfile}
                    saving={saveBusy}
                  />
                </div>
              )}
            </motion.div>
          )}
        </section>
      </div>
    </main>
  );
}

export default function App() {
  const { isAuthenticated, signIn, signUp, busy, theme, toggleTheme } = useAuth();

  if (!isAuthenticated) {
    return (
      <AuthPage
        onSignIn={signIn}
        onSignUp={signUp}
        busy={busy}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    );
  }

  return <DashboardApp />;
}
