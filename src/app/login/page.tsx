import { Sparkles } from "lucide-react";
import { AppleIcon, GithubIcon, GoogleIcon } from "../../components/icons";
import Button from "../../components/ui/Button";
import { LoginForm } from "@/src/components/ui/LoginForm";

export default function LoginPage() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <div className="grid min-h-dvh lg:grid-cols-2">
        {/* Left — Login */}
        <section className="flex h-dvh items-center justify-center px-6 pt-8 sm:px-10 lg:px-16">
          <div className="w-full max-w-md py-2">
            {/* Logo */}
            <div className="mb-5 flex items-center gap-3">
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

              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Sign in to continue to your workspace.
              </p>
            </div>

            {/* Social login */}
            <div className="mt-4 space-y-2">
              <Button variant="primary" type="button">
                <GoogleIcon />
                Continue with Google
              </Button>

              <Button type="button" variant="primary">
                <AppleIcon />
                Continue with Apple
              </Button>

              <Button type="button" variant="primary">
                <GithubIcon />
                Continue with GitHub
              </Button>
            </div>

            {/* Divider */}
            <div className="my-4 flex items-center gap-4">
              <div className="h-px flex-1 bg-border" />

              <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                Or
              </span>

              <div className="h-px flex-1 bg-border" />
            </div>
            {/* Login form */}
            <LoginForm />

            {/* Register */}
            <p className="mt-4 text-center text-sm text-muted-foreground">
              New here?{" "}
              <a
                href="/register"
                className="font-medium text-primary hover:underline"
              >
                Create an account
              </a>
            </p>
          </div>
        </section>

        {/* Right — Visual */}
        <section className="relative hidden overflow-hidden bg-surface lg:flex">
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
