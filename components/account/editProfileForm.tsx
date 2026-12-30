
"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters")
    .max(60, "Name cannot exceed 60 characters")
    .regex(/^[a-zA-Z\s.'-]+$/, "Please enter a valid name"),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

interface EditProfileFormProps {
  initialValues: {
    name: string;
    email: string;
    phone: string;
  };
}

const inputClass =
  "mt-1 w-full border border-outline-variant bg-white px-3 py-2.5 text-base font-normal text-text outline-none placeholder:text-secondary/60 focus:border-primary aria-invalid:border-error sm:text-sm";

const readOnlyClass =
  "mt-1 w-full cursor-not-allowed border border-outline-variant bg-surface-container px-3 py-2.5 text-base font-normal text-secondary outline-none sm:text-sm";

const labelClass = "text-xs font-bold text-text";

export default function EditProfileForm({
  initialValues,
}: EditProfileFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: initialValues.name,
    },
    mode: "onTouched",
  });

  const onSubmit = async (data: ProfileFormValues) => {
    // TODO: Connect to Laravel update-profile API.
    console.log("Updated profile:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="border border-outline-variant bg-white p-5 sm:p-7">
        <div className="mb-2 pb-5">
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-secondary">
            Personal Information
          </p>

          <h2 className="mt-2 font-display text-xl text-text">
            Your Profile
          </h2>

          <p className="mt-2 text-xs leading-5 text-secondary">
            Update your name and manage your account information.
          </p>
        </div>

        <div className="space-y-5">
          {/* Full Name - Editable */}
          <div>
            <label htmlFor="name" className={labelClass}>
              Full Name
            </label>

            <input
              id="name"
              type="text"
              autoComplete="name"
              placeholder="Enter your full name"
              aria-invalid={!!errors.name}
              {...register("name")}
              className={inputClass}
            />

            {errors.name && (
              <p className="mt-1 text-xs font-normal text-error">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Email - Read Only */}
          <div>
            <label htmlFor="email" className={labelClass}>
              Email Address
            </label>

            <input
              id="email"
              type="email"
              value={initialValues.email}
              readOnly
              aria-readonly="true"
              className={readOnlyClass}
            />

            <p className="mt-1 text-[10px] text-secondary">
              Email address cannot be changed.
            </p>
          </div>

          {/* Mobile Number - Read Only */}
          <div>
            <label htmlFor="phone" className={labelClass}>
              Mobile Number
            </label>

            <div className="mt-1 flex items-center border border-outline-variant bg-surface-container">
              <div className="flex h-10 shrink-0 items-center border-r border-outline-variant px-3">
                <span className="text-xs font-normal text-secondary">
                  +91
                </span>
              </div>

              <input
                id="phone"
                type="tel"
                value={initialValues.phone}
                readOnly
                aria-readonly="true"
                className="w-full min-w-0 flex-1 cursor-not-allowed bg-transparent px-3 py-2.5 text-base font-normal text-secondary outline-none sm:text-sm"
              />
            </div>

            <p className="mt-1 text-[10px] text-secondary">
              Mobile number cannot be changed.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-outline-variant pt-5 sm:flex-row sm:justify-end">
          <Link
            href="/account"
            className="flex items-center justify-center border border-outline-variant px-6 py-3 text-xs font-semibold text-text transition-colors hover:bg-surface-container"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={isSubmitting || !isDirty}
            className="bg-primary px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </form>
  );
}
