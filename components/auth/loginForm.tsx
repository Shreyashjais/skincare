"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { LockKeyhole, Eye, EyeOff } from "lucide-react";

const loginSchema = z.object({
  phone: z
    .string()
    .trim()
    .length(10, "Please enter a valid 10-digit mobile number")
    .regex(/^[6-9]\d{9}$/, "Please enter a valid Indian mobile number"),

  password: z.string().min(8, "Password must be at least 8 characters"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      phone: "",
      password: "",
    },
    mode: "onTouched",
  });

  const onSubmit = async (data: LoginFormValues) => {
    console.log("Login details:", data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="w-full bg-white"
    >
      <div className="mb-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary">
          Welcome Back
        </p>

        <h1 className="mt-2 font-display text-2xl text-text sm:text-3xl">
          Log in to your account
        </h1>
      </div>

      <div className="space-y-4">
        <div className="text-xs font-bold">
          <label htmlFor="phone" className="text-text">
            Mobile Number
          </label>

          <div
            className={`mt-1 flex items-center border ${
              errors.phone
                ? "border-error"
                : "border-outline-variant focus-within:border-primary"
            }`}
          >
            <div className="flex h-10 shrink-0 items-center border-r border-outline-variant px-3">
              <span className="text-xs font-normal text-text">+91</span>
            </div>

            <input
              id="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="10-digit mobile number"
              maxLength={10}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              {...register("phone", {
                setValueAs: (value: string) =>
                  value.replace(/\D/g, "").slice(0, 10),
              })}
              className="w-full min-w-0 flex-1 bg-transparent px-3 py-2.5 text-base font-normal text-text outline-none placeholder:text-secondary/60 sm:text-sm"
            />
          </div>

          {errors.phone && (
            <p
              id="phone-error"
              role="alert"
              className="mt-1 font-normal text-error"
            >
              {errors.phone.message}
            </p>
          )}
        </div>
        <div className="text-xs font-bold">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="password" className="text-text">
              Password
            </label>

            <Link
              href="/forgot-password"
              className="font-medium text-primary transition-colors hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          <div
            className={`mt-1 flex items-center border ${
              errors.password
                ? "border-error"
                : "border-outline-variant focus-within:border-primary"
            }`}
          >
            <LockKeyhole size={16} className="ml-3 shrink-0 text-secondary" />

            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter password"
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? "password-error" : undefined}
              {...register("password")}
              className="w-full min-w-0 flex-1 bg-transparent px-3 py-2.5 text-base font-normal text-text outline-none placeholder:text-secondary/60 sm:text-sm"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="mr-1 shrink-0 p-2 text-secondary transition-colors hover:text-primary"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          {errors.password && (
            <p
              id="password-error"
              role="alert"
              className="mt-1 font-normal text-error"
            >
              {errors.password.message}
            </p>
          )}
        </div>
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-5 w-full cursor-pointer bg-primary px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Logging in..." : "Login"}
      </button>
      <p className="mt-4 text-center text-[11px] leading-5 text-secondary">
        By continuing, you agree to our{" "}
        <Link
          href="/terms"
          className="font-medium text-text underline underline-offset-2"
        >
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link
          href="/privacy"
          className="font-medium text-text underline underline-offset-2"
        >
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-6 border-t border-outline-variant pt-5 text-center">
        <p className="text-xs font-normal text-secondary">
          New to our skincare community?{" "}
          <Link
            href="/signup"
            className="font-semibold text-primary underline underline-offset-4 transition-colors hover:text-primary-container"
          >
            Create an account
          </Link>
        </p>
      </div>
    </form>
  );
}