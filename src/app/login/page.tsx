"use client";

import { useState } from "react";
import { ArrowRight, Lock, Mail, Sparkles } from "lucide-react";
import { AppleIcon, GithubIcon, GoogleIcon } from "../../components/icons";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* Left — Login */}
        <section className="flex items-center justify-center px-6 py-12 sm:px-10 lg:px-16">
          <div className="w-full max-w-md">
            {/* Logo */}
            <div className="mb-12 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-elegant">
                <Sparkles className="h-5 w-5" />
              </div>

              <span className="font-display text-2xl">Note Lab</span>
            </div>

            {/* Heading */}
            <div>
              <h1 className="font-display text-5xl leading-[1.05] tracking-tight">
                Welcome back
              </h1>

              <p className="mt-4 text-base leading-7 text-muted-foreground">
                Sign in to continue to your workspace.
              </p>
            </div>

            {/* Social login */}
            <div className="mt-9 space-y-3">
              <button
                type="button"
                className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-border bg-card text-sm font-medium shadow-soft transition hover:bg-muted"
              >
                <GoogleIcon />
                Continue with Google
              </button>

              <button
                type="button"
                className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-border bg-card text-sm font-medium shadow-soft transition hover:bg-muted"
              >
                <AppleIcon />
                Continue with Apple
              </button>

              <button
                type="button"
                className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-border bg-card text-sm font-medium shadow-soft transition hover:bg-muted"
              >
                <GithubIcon />
                Continue with GitHub
              </button>
            </div>

            {/* Divider */}
            <div className="my-8 flex items-center gap-4">
              <div className="h-px flex-1 bg-border" />

              <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                Or
              </span>

              <div className="h-px flex-1 bg-border" />
            </div>

            {/* Login form */}
            <form
              className="space-y-5"
              onSubmit={(event) => {
                event.preventDefault();

                console.log({
                  email,
                  password,
                });
              }}
            >
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium"
                >
                  Email
                </label>

                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@studio.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="h-12 w-full rounded-xl border border-input bg-card pl-11 pr-4 text-sm outline-none transition placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/20"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="password" className="text-sm font-medium">
                    Password
                  </label>

                  <button
                    type="button"
                    className="text-sm text-primary hover:underline"
                  >
                    Forgot?
                  </button>
                </div>

                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                  <input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="h-12 w-full rounded-xl border border-input bg-card pl-11 pr-4 text-sm outline-none transition placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/20"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-medium text-primary-foreground shadow-elegant transition hover:opacity-90"
              >
                Sign in
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* Register */}
            <p className="mt-7 text-center text-sm text-muted-foreground">
              New here?{" "}
              <button
                type="button"
                className="font-medium text-primary hover:underline"
              >
                Create an account
              </button>
            </p>
          </div>
        </section>

        {/* Right — Visual */}
        <section className="relative hidden overflow-hidden bg-surface lg:flex">
          <div className="absolute inset-0 bg-grain opacity-70" />

          <div className="relative flex w-full items-center justify-center p-16">
            <div className="max-w-lg">
              <div className="mb-8 inline-flex rounded-full border border-border bg-card px-4 py-2 text-sm shadow-soft">
                Your ideas, beautifully organized.
              </div>

              <h2 className="font-display text-6xl leading-[1.02] tracking-tight">
                Think.
                <br />
                Write.
                <br />
                <span className="text-primary">Create.</span>
              </h2>

              <p className="mt-7 max-w-md text-base leading-7 text-muted-foreground">
                A calm and focused space for your notes, ideas and creative
                work.
              </p>

              <div className="mt-12 rounded-3xl border border-border bg-card p-5 shadow-float">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold">Recent notes</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Your creative workspace
                    </p>
                  </div>

                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-soft text-primary">
                    <Sparkles className="h-4 w-4" />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="rounded-xl bg-muted p-4">
                    <div className="h-2 w-28 rounded-full bg-foreground/15" />
                    <div className="mt-3 h-2 w-full rounded-full bg-foreground/10" />
                    <div className="mt-2 h-2 w-3/4 rounded-full bg-foreground/10" />
                  </div>

                  <div className="rounded-xl border border-border p-4">
                    <div className="h-2 w-36 rounded-full bg-foreground/15" />
                    <div className="mt-3 h-2 w-full rounded-full bg-foreground/10" />
                    <div className="mt-2 h-2 w-2/3 rounded-full bg-foreground/10" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
