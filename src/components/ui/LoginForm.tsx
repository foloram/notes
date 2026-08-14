"use client";

import { Lock, Mail, ArrowRight } from "lucide-react";
import Button from "./Button";
import { useForm } from "react-hook-form";

import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

type FormData = {
  email: string;
  password: string;
};

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: yupResolver(schema) });

  const onFormSubmit = (data: FormData) => {
    console.log("Form was submitted ");
    console.log(data);
  };

  return (
    <>
      <form className="space-y-5" onSubmit={handleSubmit(onFormSubmit)}>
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
              className="h-12 w-full rounded-xl border border-input bg-card pl-11 pr-4 text-sm outline-none transition placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/20"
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
              className="h-12 w-full rounded-xl border border-input bg-card pl-11 pr-4 text-sm outline-none transition placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/20"
              {...register("password")}
            ></input>
          </div>
        </div>

        {/* Submit */}
        <Button type="submit" variant="secondary">
          Sign in
          <ArrowRight className="h-4 w-4" />
        </Button>
        <p>{errors.email?.message}</p>
        <p>{errors.password?.message}</p>
      </form>
    </>
  );
}

const schema = yup.object().shape({
  email: yup.string().email().required("Email is required"),
  password: yup.string().required("Password is required"),
});
