"use client";

import { useState } from "react";
import { ArrowLeft, Bell, Shield, Sun, User } from "lucide-react";
import Link from "next/link";
import { useTheme } from "@/components/ThemeProvider";

type SettingsSection = "account" | "appearance" | "security" | "notifications";

const sections = [
  {
    id: "account",
    label: "Account",
    icon: User,
  },
  {
    id: "appearance",
    label: "Appearance",
    icon: Sun,
  },
  {
    id: "security",
    label: "Security",
    icon: Shield,
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: Bell,
  },
] as const;

export default function SettingsPage() {
  const [section, setSection] = useState<SettingsSection>("account");
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="flex h-16 items-center gap-3 px-5 md:px-10">
          <Link
            href="/dashboard"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>

          <h1 className="text-lg font-semibold">Settings</h1>
        </div>
      </header>

      {/* Content */}
      <div className="mx-auto grid max-w-5xl gap-10 px-5 py-10 md:grid-cols-[220px_1fr] md:px-10">
        {/* Sidebar */}
        <nav className="self-start space-y-0.5 md:sticky md:top-24">
          {sections.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                className={`flex h-9 w-full items-center gap-2.5 rounded-lg px-3 text-sm transition ${
                  active
                    ? "bg-secondary font-medium text-foreground"
                    : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Main content */}
        <div className="space-y-6">
          {section === "account" && (
            <SettingsCard
              title="Profile"
              description="Manage your account information."
            >
              <div className="space-y-6">
                <div className="flex items-center gap-5">
                  <div className="grid h-20 w-20 place-items-center rounded-2xl bg-secondary text-2xl font-semibold text-foreground">
                    U
                  </div>

                  <div>
                    <div className="font-medium">Your account</div>
                    <div className="text-sm text-muted-foreground">
                      Your profile information
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <SettingsInput label="Display name" placeholder="Your name" />

                  <SettingsInput
                    label="Email"
                    type="email"
                    placeholder="you@example.com"
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    className="h-9 rounded-xl border border-border px-4 text-sm transition hover:bg-muted"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    className="h-9 rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:opacity-90"
                  >
                    Save changes
                  </button>
                </div>
              </div>
            </SettingsCard>
          )}

          {section === "appearance" && (
            <SettingsCard
              title="Appearance"
              description="Customize how Note Lab looks to you."
            >
              <div className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <ThemeCard
                    label="Light"
                    active={theme === "light"}
                    onClick={() => setTheme("light")}
                  />

                  <ThemeCard
                    label="Dark"
                    active={theme === "dark"}
                    onClick={() => setTheme("dark")}
                  />
                </div>

                <SettingRow
                  label="Reduce motion"
                  description="Minimize animations across the app."
                />

                <SettingRow
                  label="Compact density"
                  description="Show more notes per screen."
                />
              </div>
            </SettingsCard>
          )}

          {section === "security" && (
            <SettingsCard
              title="Security"
              description="Manage your password and account security."
            >
              <div className="space-y-4">
                <SettingsInput
                  label="Current password"
                  type="password"
                  placeholder="••••••••"
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <SettingsInput
                    label="New password"
                    type="password"
                    placeholder="••••••••"
                  />

                  <SettingsInput
                    label="Confirm password"
                    type="password"
                    placeholder="••••••••"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    className="h-9 rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:opacity-90"
                  >
                    Change password
                  </button>
                </div>
              </div>
            </SettingsCard>
          )}

          {section === "notifications" && (
            <SettingsCard
              title="Notifications"
              description="Choose which notifications you want to receive."
            >
              <div>
                <SettingRow
                  label="Email digest"
                  description="A weekly summary of your activity."
                  defaultOn
                />

                <SettingRow
                  label="Product updates"
                  description="Occasional updates from Note Lab."
                />

                <SettingRow
                  label="Reminders"
                  description="Helpful reminders about your notes."
                />
              </div>
            </SettingsCard>
          )}
        </div>
      </div>
    </div>
  );
}

type SettingsCardProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
};

function SettingsCard({ title, description, children }: SettingsCardProps) {
  return (
    <section className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold">{title}</h2>

        {description && (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        )}
      </div>

      {children}
    </section>
  );
}

type SettingsInputProps = {
  label: string;
  type?: string;
  placeholder?: string;
};

function SettingsInput({
  label,
  type = "text",
  placeholder,
}: SettingsInputProps) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-foreground/80">{label}</span>

      <input
        type={type}
        placeholder={placeholder}
        className="mt-1.5 h-10 w-full rounded-xl border border-border bg-background px-3 text-sm transition focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30"
      />
    </label>
  );
}

type SettingRowProps = {
  label: string;
  description: string;
  defaultOn?: boolean;
};

function SettingRow({
  label,
  description,
  defaultOn = false,
}: SettingRowProps) {
  const [on, setOn] = useState(defaultOn);

  return (
    <div className="flex items-center justify-between gap-4 border-t border-border py-4 first:border-t-0">
      <div>
        <div className="text-sm font-medium">{label}</div>

        <div className="mt-0.5 text-xs text-muted-foreground">
          {description}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setOn((value) => !value)}
        className={`relative h-6 w-10 shrink-0 rounded-full transition-colors ${
          on ? "bg-primary" : "bg-muted"
        }`}
        aria-pressed={on}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-all ${
            on ? "left-4.5" : "left-0.5"
          }`}
        />
      </button>
    </div>
  );
}

type ThemeCardProps = {
  label: string;
  active: boolean;
  onClick: () => void;
};

function ThemeCard({ label, active, onClick }: ThemeCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-xl border p-4 text-left transition ${
        active
          ? "border-primary bg-primary/5 ring-2 ring-primary/20"
          : "border-border hover:bg-muted"
      }`}
    >
      <div
        className={`h-20 rounded-lg border border-border ${
          label === "Light" ? "bg-white" : "bg-zinc-900"
        }`}
      />

      <div className="mt-3 flex items-center justify-between">
        <span className="text-sm font-medium">{label}</span>

        {active && (
          <span className="text-xs font-medium text-primary">Active</span>
        )}
      </div>
    </button>
  );
}
