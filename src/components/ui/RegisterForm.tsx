"use client";

import { Lock, Mail, ArrowRight, AlertCircle, User } from "lucide-react";
import Button from "./Button";
import { useForm } from "react-hook-form";

import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

import { useRouter } from "next/navigation";
import { registerUser } from "@/lib/api";
import { useState } from "react";

type FormData = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const schema = yup.object().shape({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Confirm Password is required"),
});

export function RegisterForm() {
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const router = useRouter();

  const onFormSubmit = async (data: FormData) => {
    try {
      const user = await registerUser({
        username: data.name,
        email: data.email,
        password: data.password,
      });

      console.log("Registered:", user);

      router.push("/dashboard");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Registration failed";

      setServerError(
        message === "Username or email already exists"
          ? "You have already registered. Please log in instead."
          : message,
      );
    }
  };

  const firstError =
    errors.name?.message ||
    errors.email?.message ||
    errors.password?.message ||
    errors.confirmPassword?.message;

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onFormSubmit)}>
      {/* Name */}
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium">
          Name
        </label>
        <div className="relative">
          <User className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <input
            id="name"
            type="text"
            placeholder="Your Name"
            className="h-11 w-full rounded-xl border border-input bg-card pl-11 pr-4 text-sm outline-none transition placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/20"
            {...register("name")}
          />
        </div>
      </div>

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
          />
        </div>
      </div>

      {/* Password */}
      <div>
        <label htmlFor="password" className="mb-2 block text-sm font-medium">
          Password
        </label>
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            placeholder="********"
            className="h-11 w-full rounded-xl border border-input bg-card pl-11 pr-4 text-sm outline-none transition placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/20"
            {...register("password")}
          />
        </div>
      </div>

      {/* Confirm Password */}
      <div>
        <label
          htmlFor="confirmPassword"
          className="mb-2 block text-sm font-medium"
        >
          Confirm Password
        </label>
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            id="confirmPassword"
            type="password"
            autoComplete="new-password"
            placeholder="********"
            className="h-11 w-full rounded-xl border border-input bg-card pl-11 pr-4 text-sm outline-none transition placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/20"
            {...register("confirmPassword")}
          />
        </div>
      </div>
      {/* Submit */}
      <Button type="submit" variant="secondary">
        Create Account
        <ArrowRight className="h-4 w-4" />
      </Button>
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
  );
}
