import { Sparkles } from "lucide-react";
import { RegisterForm } from "@/src/components/ui/RegisterForm";
export default function RegisterPage() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <div className="grid min-h-dvh lg:grid-cols-2">
        {/* Left — Register */}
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
                Create an account
              </h1>

              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Join us to start organizing your thoughts and ideas.
              </p>
            </div>

            {/* Register form */}
            <div className="mt-7">
              <RegisterForm />
            </div>
            {/* Sign in */}
            <p className="mt-7 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <a
                href="/login"
                className="font-medium text-primary hover:underline"
              >
                Sign in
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
