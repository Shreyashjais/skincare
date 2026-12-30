"use client";

import Link from "next/link";
import { ReactNode, useEffect, useMemo, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import CustomDropdown from "@/components/general/customDropdown";

const signupSchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your full name"),
    email: z.string().trim().email("Please enter a valid email address"),
    phone: z
      .string()
      .trim()
      .length(10, "Please enter a valid 10-digit mobile number")
      .regex(/^[6-9]\d{9}$/, "Please enter a valid Indian mobile number"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
    state: z.string().min(1, "Please select your state"),
    city: z.string().min(1, "Please select your city"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type SignupFormValues = z.infer<typeof signupSchema>;
type GeoLibrary = typeof import("country-state-city");

// Same input style as the contact form
const controlClass =
  "w-full border border-outline-variant bg-white px-3 py-2.5 text-base font-normal outline-none focus:border-primary aria-invalid:border-error sm:text-sm";
const inputClass = `mt-1 ${controlClass}`;
const rowClass = "grid grid-cols-1 items-start gap-4 sm:grid-cols-2";
const dropdownClass =
  "mt-1 [&_button[aria-expanded]]:h-11.5 sm:[&_button[aria-expanded]]:h-10.5";
const toggleClass =
  "absolute bottom-0 right-0 top-1 px-3 text-secondary transition-colors hover:text-primary";
const legalLinkClass = "font-medium text-text underline underline-offset-2";

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0 text-xs font-bold">
      <label htmlFor={id} className="text-text">
        {label}
      </label>
      {children}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1 font-normal text-error"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export default function SignupForm({
  onRegister,
}: {
  onRegister: (data: SignupFormValues) => Promise<void>;
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [geo, setGeo] = useState<GeoLibrary | null>(null);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting, isSubmitted },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      state: "",
      city: "",
    },
    mode: "onTouched",
  });

  const selectedState = useWatch({ control, name: "state" });

  useEffect(() => {
    import("country-state-city").then(setGeo);
  }, []);

  const stateOptions = useMemo(
    () =>
      geo?.State.getStatesOfCountry("IN").map((state) => ({
        key: state.isoCode,
        label: state.name,
      })) ?? [],
    [geo],
  );

  const cityOptions = useMemo(
    () =>
      geo && selectedState
        ? geo.City.getCitiesOfState("IN", selectedState).map((city) => ({
            key: city.name,
            label: city.name,
          }))
        : [],
    [geo, selectedState],
  );

 const onSubmit = async (data: SignupFormValues) => {
  const stateName = geo?.State.getStateByCodeAndCountry(data.state, "IN")?.name;

  await onRegister({ ...data, state: stateName ?? data.state });
};

  const a11y = (name: keyof SignupFormValues) => ({
    id: name,
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="w-full bg-white"
    >
      <div className="mb-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary">
          Join Our Community
        </p>
        <h1 className="mt-2 font-display text-2xl text-text sm:text-3xl">
          Create your account
        </h1>
      </div>

      <div className="space-y-4">
        <Field id="name" label="Full Name" error={errors.name?.message}>
          <input
            {...a11y("name")}
            {...register("name")}
            autoComplete="name"
            placeholder="Your full name"
            className={inputClass}
          />
        </Field>

        <Field id="email" label="Email Address" error={errors.email?.message}>
          <input
            {...a11y("email")}
            {...register("email")}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={inputClass}
          />
        </Field>

        <Field id="phone" label="Mobile Number" error={errors.phone?.message}>
          <div className="mt-1 flex">
            <span
              className={`flex items-center border border-r-0 px-3 font-normal text-text ${
                errors.phone ? "border-error" : "border-outline-variant"
              }`}
            >
              +91
            </span>
            <input
              {...a11y("phone")}
              {...register("phone", {
                setValueAs: (value: string) =>
                  value.replace(/\D/g, "").slice(0, 10),
              })}
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="10-digit mobile number"
              maxLength={10}
              className={`min-w-0 ${controlClass}`}
            />
          </div>
        </Field>

        <div className={rowClass}>
          <Field id="password" label="Password" error={errors.password?.message}>
            <div className="relative">
              <input
                {...a11y("password")}
                {...register("password")}
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="8+ characters"
                className={`${inputClass} pr-11`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className={toggleClass}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </Field>

          <Field
            id="confirmPassword"
            label="Confirm Password"
            error={errors.confirmPassword?.message}
          >
            <div className="relative">
              <input
                {...a11y("confirmPassword")}
                {...register("confirmPassword")}
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Re-enter"
                className={`${inputClass} pr-11`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                className={toggleClass}
              >
                {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </Field>
        </div>

        <div className={rowClass}>
          <div className="min-w-0 text-xs font-bold">
            <span className="text-text">State</span>
            <div className={dropdownClass}>
              <Controller
                name="state"
                control={control}
                render={({ field }) => (
                  <CustomDropdown
                    items={stateOptions}
                    label={geo ? "Select state" : "Loading..."}
                    selectedKey={field.value}
                    onSelect={(key) => {
                      field.onChange(key);
                      setValue("city", "", {
                        shouldValidate: isSubmitted,
                        shouldDirty: true,
                      });
                    }}
                    disabled={!geo}
                    error={errors.state?.message}
                  />
                )}
              />
            </div>
          </div>

          <div className="min-w-0 text-xs font-bold">
            <span className="text-text">City</span>
            <div className={dropdownClass}>
              <Controller
                name="city"
                control={control}
                render={({ field }) => (
                  <CustomDropdown
                    items={cityOptions}
                    label={selectedState ? "Select city" : "Select state first"}
                    selectedKey={field.value}
                    onSelect={field.onChange}
                    disabled={!selectedState}
                    error={errors.city?.message}
                  />
                )}
              />
            </div>
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-5 w-full cursor-pointer bg-primary px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Creating account..." : "Create Account"}
      </button>

      <p className="mt-4 text-center text-[11px] leading-5 text-secondary">
        By registering, you agree to our{" "}
        <Link href="/terms" className={legalLinkClass}>
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className={legalLinkClass}>
          Privacy Policy
        </Link>
        .
      </p>

      <div className="mt-6 border-t border-outline-variant pt-5 text-center">
        <p className="text-xs font-normal text-secondary">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-primary underline underline-offset-4 transition-colors hover:text-primary-container"
          >
            Login
          </Link>
        </p>
      </div>
    </form>
  );
}