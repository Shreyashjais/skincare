"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Please enter a valid Indian mobile number"),
});

type Values = z.infer<typeof schema>;

export default function ForgotPasswordForm({
  defaultPhone,
  onSent,
}: {
  defaultPhone: string;
  onSent: (phone: string) => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { phone: defaultPhone },
    mode: "onTouched",
  });

  const onSubmit = async ({ phone }: Values) => {
    // TODO: await your send OTP API
    onSent(phone);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <h1 className="font-display text-2xl text-text sm:text-3xl">
        Forgot password
      </h1>
      <p className="mt-2 text-sm leading-6 text-secondary">
        Enter your mobile number to get a verification code.
      </p>

      <label htmlFor="phone" className="mt-6 block text-xs font-bold text-text">
        Mobile Number
      </label>
      <div className="mt-1 flex">
        <span className="flex items-center border border-r-0 border-outline-variant px-3 text-xs">
          +91
        </span>
        <input
          id="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          maxLength={10}
          placeholder="10-digit mobile number"
          aria-invalid={!!errors.phone}
          {...register("phone")}
          className="w-full min-w-0 border border-outline-variant bg-white px-3 py-2.5 text-base outline-none focus:border-primary aria-invalid:border-error sm:text-sm"
        />
      </div>
      {errors.phone && (
        <p role="alert" className="mt-1 text-xs text-error">
          {errors.phone.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-5 w-full cursor-pointer bg-primary px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Sending..." : "Send OTP"}
      </button>

      <p className="mt-4 text-center text-xs text-secondary">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="font-semibold text-primary hover:underline">
          Register
        </Link>
      </p>
      <p className="mt-3 text-center text-xs">
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Back to Login
        </Link>
      </p>
    </form>
  );
}