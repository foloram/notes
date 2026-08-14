import { Sparkles } from "lucide-react";
import { RegisterForm } from "@/src/components/ui/RegisterForm";
export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* Left — Register */}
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
                Create an account
              </h1>

              <p className="mt-4 text-base leading-7 text-muted-foreground">
                Join us to start organizing your thoughts and ideas.
              </p>
            </div>

            {/* Register form */}
            <RegisterForm />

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
      </div>
    </main>
  );
}
