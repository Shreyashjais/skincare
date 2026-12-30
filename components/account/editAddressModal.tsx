
"use client";

import { useEffect, useMemo } from "react";
import { Modal } from "antd";
import { Controller, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { City, State } from "country-state-city";

import type { IAddress } from "@/components/checkout/addressCard";
import CustomDropdown from "@/components/general/customDropdown";

const addressSchema = z.object({
  type: z.enum(["Home", "Work", "Other"], {
    error: "Please select address type",
  }),
  name: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters")
    .max(60, "Name cannot exceed 60 characters")
    .regex(/^[a-zA-Z\s.'-]+$/, "Please enter a valid name"),

  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),

  addressLine: z
    .string()
    .trim()
    .min(5, "Address must contain at least 5 characters")
    .max(200, "Address cannot exceed 200 characters"),

  state: z.string().min(1, "Please select your state"),
  city: z.string().min(1, "Please select your city"),

  pincode: z
    .string()
    .trim()
    .regex(/^[1-9]\d{5}$/, "Enter a valid 6-digit pincode"),
});

type AddressFormValues = z.infer<typeof addressSchema>;

interface EditAddressModalProps {
  address: IAddress;
  onClose: () => void;
  onSave: (updated: IAddress) => void;
}

const inputClass =
  "mt-1 w-full border border-outline-variant bg-white px-3 py-2.5 text-base font-normal text-text outline-none placeholder:text-secondary/60 focus:border-primary aria-invalid:border-error sm:text-sm";

const labelClass = "text-xs font-bold text-text";

const addressTypes = [
  { key: "Home", label: "Home" },
  { key: "Work", label: "Work" },
  { key: "Other", label: "Other" },
];

const countryCode = "IN";

export default function EditAddressModal({
  address,
  onClose,
  onSave,
}: EditAddressModalProps) {
  const states = useMemo(
    () => State.getStatesOfCountry(countryCode),
    [],
  );

  const stateOptions = useMemo(
    () => states.map((state) => ({
      key: state.isoCode,
      label: state.name,
    })),
    [states],
  );

  // Find the ISO code from the existing saved state name.
  const initialStateCode =
    states.find((state) => state.name === address.state)?.isoCode ?? "";

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<AddressFormValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      type: address.type as AddressFormValues["type"],
      name: address.name,
      phone: address.phone.replace(/^\+91\s?/, ""),
      addressLine: address.addressLine,
      state: initialStateCode,
      city: address.city,
      pincode: address.pincode,
    },
    mode: "onTouched",
  });

  const selectedState = useWatch({
    control,
    name: "state",
  });

  const cityOptions = useMemo(() => {
    if (!selectedState) return [];

    return City.getCitiesOfState(countryCode, selectedState).map(
      (city) => ({
        key: city.name,
        label: city.name,
      }),
    );
  }, [selectedState]);

  useEffect(() => {
    reset({
      type: address.type as AddressFormValues["type"],
      name: address.name,
      phone: address.phone.replace(/^\+91\s?/, ""),
      addressLine: address.addressLine,
      state: initialStateCode,
      city: address.city,
      pincode: address.pincode,
    });
  }, [address, initialStateCode, reset]);

  const onSubmit = (data: AddressFormValues) => {
    const selectedStateName = State.getStateByCodeAndCountry(
      data.state,
      countryCode,
    )?.name;

    if (!selectedStateName) return;

    onSave({
      ...address,
      ...data,
      state: selectedStateName,
      phone: `+91 ${data.phone}`,
    });
  };

  return (
    <Modal
      open
      onCancel={onClose}
      footer={null}
      centered
      width={520}
      destroyOnHidden
      title={
        <h2 className="font-display text-xl font-normal text-text">
          Edit Address
        </h2>
      }
    >
      <p className="mb-5 text-xs text-secondary">
        Update your saved delivery address details.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="space-y-4">
          {/* Address Type */}
          <div>
            <label className={labelClass}>Address Type</label>
            <div className="mt-1">
              <Controller
                name="type"
                control={control}
                render={({ field }) => (
                  <CustomDropdown
                    items={addressTypes}
                    label="Select address type"
                    selectedKey={field.value}
                    onSelect={field.onChange}
                    error={errors.type?.message}
                  />
                )}
              />
            </div>
          </div>

          {/* Full Name */}
          <div>
            <label htmlFor="address-name" className={labelClass}>
              Full Name
            </label>
            <input
              id="address-name"
              autoComplete="name"
              {...register("name")}
              placeholder="Enter full name"
              aria-invalid={!!errors.name}
              className={inputClass}
            />
            {errors.name && (
              <p className="mt-1 text-xs font-normal text-error">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Mobile Number */}
          <div>
            <label htmlFor="address-phone" className={labelClass}>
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
                id="address-phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={10}
                placeholder="10-digit mobile number"
                aria-invalid={!!errors.phone}
                {...register("phone", {
                  setValueAs: (value: string) =>
                    value.replace(/\D/g, "").slice(0, 10),
                })}
                className="w-full min-w-0 flex-1 bg-transparent px-3 py-2.5 text-base font-normal text-text outline-none placeholder:text-secondary/60 sm:text-sm"
              />
            </div>

            {errors.phone && (
              <p className="mt-1 text-xs font-normal text-error">
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* Address */}
          <div>
            <label htmlFor="address-line" className={labelClass}>
              Address
            </label>
            <textarea
              id="address-line"
              rows={2}
              autoComplete="street-address"
              {...register("addressLine")}
              placeholder="House number, street, area"
              aria-invalid={!!errors.addressLine}
              className={`${inputClass} resize-none`}
            />
            {errors.addressLine && (
              <p className="mt-1 text-xs font-normal text-error">
                {errors.addressLine.message}
              </p>
            )}
          </div>

          {/* State and City */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>State</label>
              <div className="mt-1">
                <Controller
                  name="state"
                  control={control}
                  render={({ field }) => (
                    <CustomDropdown
                      items={stateOptions}
                      label="Select state"
                      selectedKey={field.value}
                      onSelect={(key) => {
                        field.onChange(key);
                        setValue("city", "", {
                          shouldValidate: true,
                          shouldDirty: true,
                        });
                      }}
                      error={errors.state?.message}
                    />
                  )}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>City</label>
              <div className="mt-1">
                <Controller
                  name="city"
                  control={control}
                  render={({ field }) => (
                    <CustomDropdown
                      items={cityOptions}
                      label="Select city"
                      selectedKey={field.value}
                      disabled={!selectedState}
                      onSelect={field.onChange}
                      error={errors.city?.message}
                    />
                  )}
                />
              </div>
            </div>
          </div>

          {/* Pincode */}
          <div>
            <label htmlFor="address-pincode" className={labelClass}>
              Pincode
            </label>
            <input
              id="address-pincode"
              type="text"
              inputMode="numeric"
              autoComplete="postal-code"
              maxLength={6}
              {...register("pincode", {
                setValueAs: (value: string) =>
                  value.replace(/\D/g, "").slice(0, 6),
              })}
              placeholder="6-digit pincode"
              aria-invalid={!!errors.pincode}
              className={inputClass}
            />
            {errors.pincode && (
              <p className="mt-1 text-xs font-normal text-error">
                {errors.pincode.message}
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3 pt-5">
          <button
            type="button"
            onClick={onClose}
            className="border border-outline-variant px-5 py-2.5 text-xs font-semibold text-text transition-colors hover:bg-surface-container"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-primary px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
