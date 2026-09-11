"use client";

import { Lock, Mail, ArrowRight, AlertCircle } from "lucide-react";
import Button from "./Button";
import { useForm } from "react-hook-form";

import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import { loginUser } from "@/lib/api";
import { useState } from "react";

type FormData = {
  email: string;
  password: string;
};

const schema = yup.object().shape({
  email: yup.string().email().required("Email is required"),
  password: yup.string().required("Password is required"),
});

export function LoginForm() {
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: yupResolver(schema) });

  const router = useRouter();

  const onFormSubmit = async (data: FormData) => {
    try {
      const user = await loginUser({
        email: data.email,
        password: data.password,
      });

      console.log("Logged in:", user);

      router.push("/dashboard");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Login failed";

      setServerError(
        message === "username or password is not registered"
          ? "Incorrect email or password."
          : message,
      );
    }
  };

  const firstError = errors.email?.message || errors.password?.message;

  return (
    <>
      <form className="space-y-4" onSubmit={handleSubmit(onFormSubmit)}>
        {/* Email */}

        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium">
            Email
          </label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@google.com"
              className="h-11 w-full rounded-xl border border-input bg-card pl-11 pr-4 text-sm outline-none transition placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/20"
              {...register("email")}
            ></input>
          </div>
        </div>
        {/* Password */}

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <a href="" className="text-sm text-primary hover:underline">
              Forgot?
            </a>
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="********"
              className="h-11 w-full rounded-xl border border-input bg-card pl-11 pr-4 text-sm outline-none transition placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/20"
              {...register("password")}
            ></input>
          </div>
        </div>

        {/* Submit */}
        <Button type="submit" variant="secondary">
          Sign in
          <ArrowRight className="h-4 w-4" />
        </Button>
        {/* Error Alert */}
        <div className="h-10">
          {(firstError || serverError) && (
            <div
              role="alert"
              className="flex h-full items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 text-sm text-red-600"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />

              <p>{firstError || serverError}</p>
            </div>
          )}
        </div>
      </form>
    </>
  );
}
