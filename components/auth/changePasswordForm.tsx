"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";

const schema = z
  .object({
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type Values = z.infer<typeof schema>;

const fields = [
  { name: "password", label: "New Password" },
  { name: "confirmPassword", label: "Confirm Password" },
] as const;

export default function ChangePasswordForm({
  resetToken,
}: {
  resetToken: string;
}) {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { password: "", confirmPassword: "" },
    mode: "onTouched",
  });

  const onSubmit = async ({ password }: Values) => {
    // TODO: await your API with { resetToken, password }
    router.replace("/login");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <h1 className="font-display text-2xl text-text sm:text-3xl">
        Change password
      </h1>
      <p className="mt-2 text-sm leading-6 text-secondary">
        Choose a new password for your account.
      </p>

      <div className="mt-6 space-y-4">
        {fields.map(({ name, label }) => (
          <div key={name}>
            <label htmlFor={name} className="text-xs font-bold text-text">
              {label}
            </label>
            <div className="relative mt-1">
              <input
                id={name}
                type={show ? "text" : "password"}
                autoComplete="new-password"
                aria-invalid={!!errors[name]}
                {...register(name)}
                className="w-full min-w-0 border border-outline-variant bg-white px-3 py-2.5 pr-11 text-base outline-none focus:border-primary aria-invalid:border-error sm:text-sm"
              />
              <button
                type="button"
                onClick={() => setShow((value) => !value)}
                aria-label={show ? "Hide passwords" : "Show passwords"}
                className="absolute inset-y-0 right-0 px-3 text-secondary hover:text-primary"
              >
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors[name] && (
              <p role="alert" className="mt-1 text-xs text-error">
                {errors[name]?.message}
              </p>
            )}
          </div>
        ))}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-5 w-full cursor-pointer bg-primary px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Saving..." : "Change Password"}
      </button>

      <p className="mt-4 text-center text-xs">
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Back to Login
        </Link>
      </p>
    </form>
  );
}