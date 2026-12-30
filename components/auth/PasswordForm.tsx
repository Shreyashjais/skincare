"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { LockKeyhole, Eye, EyeOff } from "lucide-react";

const schema = z
  .object({
    currentPassword: z.string().min(1, "Please enter your current password"),
    newPassword: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Please confirm your new password"),
  })
  .refine((data) => data.newPassword !== data.currentPassword, {
    message: "New password must be different from the current one",
    path: ["newPassword"],
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type Values = z.infer<typeof schema>;

const FIELDS = [
  {
    name: "currentPassword",
    label: "Current Password",
    placeholder: "Enter current password",
    autoComplete: "current-password",
  },
  {
    name: "newPassword",
    label: "New Password",
    placeholder: "At least 8 characters",
    autoComplete: "new-password",
  },
  {
    name: "confirmPassword",
    label: "Confirm New Password",
    placeholder: "Re-enter new password",
    autoComplete: "new-password",
  },
] as const;

export default function UpdatePasswordForm() {
  const [visible, setVisible] = useState<Partial<Record<keyof Values, boolean>>>(
    {},
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    mode: "onTouched",
  });

  const onSubmit = async (data: Values) => {
    // TODO: call your change password API with data
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="w-full bg-white"
    >
      <div className="mb-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary">
          Account Security
        </p>
        <h1 className="mt-2 font-display text-2xl text-text sm:text-3xl">
          Change your password
        </h1>
      </div>

      <div className="space-y-4">
        {FIELDS.map(({ name, label, placeholder, autoComplete }) => (
          <div key={name} className="text-xs font-bold">
            <label htmlFor={name} className="text-text">
              {label}
            </label>

            <div
              className={`mt-1 flex items-center border ${
                errors[name]
                  ? "border-error"
                  : "border-outline-variant focus-within:border-primary"
              }`}
            >
              <LockKeyhole size={16} className="ml-3 shrink-0 text-secondary" />

              <input
                id={name}
                type={visible[name] ? "text" : "password"}
                autoComplete={autoComplete}
                placeholder={placeholder}
                aria-invalid={!!errors[name]}
                aria-describedby={errors[name] ? `${name}-error` : undefined}
                {...register(name)}
                className="w-full min-w-0 flex-1 bg-transparent px-3 py-2.5 text-base font-normal text-text outline-none placeholder:text-secondary/60 sm:text-sm"
              />

              <button
                type="button"
                onClick={() =>
                  setVisible((prev) => ({ ...prev, [name]: !prev[name] }))
                }
                aria-label={`${visible[name] ? "Hide" : "Show"} ${label.toLowerCase()}`}
                className="mr-1 shrink-0 p-2 text-secondary transition-colors hover:text-primary"
              >
                {visible[name] ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {errors[name] && (
              <p
                id={`${name}-error`}
                role="alert"
                className="mt-1 font-normal text-error"
              >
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
        {isSubmitting ? "Updating..." : "Update Password"}
      </button>

      <p className="mt-4 text-center text-xs">
        <Link
          href="/account"
          className="font-semibold text-primary underline underline-offset-4 transition-colors hover:text-primary-container"
        >
          Back to My Account
        </Link>
      </p>
    </form>
  );
}