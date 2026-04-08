import { motion } from "framer-motion";
import { LineChart, Sparkles, SunMoon } from "lucide-react";
import { useState } from "react";

export function AuthPage({ onSignIn, onSignUp, busy, theme, onToggleTheme }) {
  const [mode, setMode] = useState("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const isLogin = mode === "login";

  async function submitForm(event) {
    event.preventDefault();
    setError("");

    try {
      if (isLogin) {
        await onSignIn({ email, password });
      } else {
        await onSignUp({ fullName, email, password });
      }
    } catch (submissionError) {
      setError(submissionError.message || "Unable to continue");
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl items-center px-4 py-10 md:px-8">
      <div className="grid w-full gap-6 lg:grid-cols-[1.1fr,0.9fr]">
        <motion.section
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card relative overflow-hidden rounded-3xl px-6 py-10 md:px-10"
        >
          <div className="mb-10 flex items-center justify-between">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full accent-pill px-3 py-1 text-xs uppercase tracking-[0.16em]">
                <Sparkles size={13} />
                Socilytix v1.1
              </p>
              <h1 className="mt-4 font-display text-4xl font-semibold leading-tight">
                Smart Insights.
                <br />
                Smarter Growth.
              </h1>
            </div>
            <button
              type="button"
              onClick={onToggleTheme}
              className="surface inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-soft"
            >
              <SunMoon size={16} />
              {theme === "DARK" ? "Light" : "Dark"}
            </button>
          </div>

          <div className="space-y-4 text-sm text-soft">
            <p>
              A premium social analytics command center with real-time trend intelligence,
              high-contrast visuals, and growth-focused insights.
            </p>
            <div className="surface rounded-2xl p-4">
              <p className="mb-2 text-xs uppercase tracking-[0.16em] text-soft">Demo account</p>
              <p>Email: demo@socilytix.com</p>
              <p>Password: Password@123</p>
            </div>
          </div>

          <div className="pointer-events-none absolute -bottom-12 -right-12 h-48 w-48 rounded-full bg-[radial-gradient(circle,_rgba(46,217,255,0.35),_transparent_65%)]" />
          <div className="pointer-events-none absolute -top-12 left-6 h-36 w-36 rounded-full bg-[radial-gradient(circle,_rgba(76,139,255,0.25),_transparent_65%)]" />
        </motion.section>

        <motion.section
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card rounded-3xl px-6 py-8 md:px-8"
        >
          <div className="mb-5 flex gap-2 rounded-xl surface p-1">
            <button
              type="button"
              onClick={() => setMode("login")}
              className={`w-1/2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                isLogin ? "accent-pill" : "text-soft"
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setMode("register")}
              className={`w-1/2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                !isLogin ? "accent-pill" : "text-soft"
              }`}
            >
              Register
            </button>
          </div>

          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl accent-pill p-2">
              <LineChart size={18} />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold">
                {isLogin ? "Welcome back" : "Create your account"}
              </h2>
              <p className="text-sm text-soft">
                {isLogin
                  ? "Sign in to access your analytics dashboard"
                  : "Start tracking social growth with intelligent insights"}
              </p>
            </div>
          </div>

          <form className="space-y-3" onSubmit={submitForm}>
            {!isLogin && (
              <div>
                <label htmlFor="fullName" className="mb-1 block text-sm text-soft">
                  Full Name
                </label>
                <input
                  id="fullName"
                  className="surface w-full rounded-xl px-3 py-2.5 outline-none transition focus:ring-2 focus:ring-[var(--accent-soft)]"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  required
                />
              </div>
            )}
            <div>
              <label htmlFor="email" className="mb-1 block text-sm text-soft">
                Email
              </label>
              <input
                id="email"
                type="email"
                className="surface w-full rounded-xl px-3 py-2.5 outline-none transition focus:ring-2 focus:ring-[var(--accent-soft)]"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="password" className="mb-1 block text-sm text-soft">
                Password
              </label>
              <input
                id="password"
                type="password"
                className="surface w-full rounded-xl px-3 py-2.5 outline-none transition focus:ring-2 focus:ring-[var(--accent-soft)]"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                minLength={8}
              />
            </div>

            {error && <p className="text-sm text-red-400">{error}</p>}

            <button
              type="submit"
              disabled={busy}
              className="mt-1 w-full rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[#031420] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {busy ? "Please wait..." : isLogin ? "Login" : "Create Account"}
            </button>
          </form>
        </motion.section>
      </div>
    </main>
  );
}
