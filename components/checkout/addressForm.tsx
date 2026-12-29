
"use client";

import { X } from "lucide-react";

interface AddressFormProps {
  onClose: () => void;
}

const inputClass =
  "w-full border border-outline-variant bg-surface px-3 py-3 text-xs text-text outline-none transition-colors placeholder:text-secondary/60 focus:border-primary";

export default function AddressForm({ onClose }: AddressFormProps) {
  return (
    <section className="border border-outline-variant bg-surface p-5 sm:p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-secondary">
            Delivery Details
          </p>

          <h3 className="mt-1 font-display text-xl text-text">
            Add New Address
          </h3>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close address form"
          className="grid size-9 place-items-center rounded-full text-secondary transition-colors hover:bg-surface-container hover:text-text"
        >
          <X size={18} />
        </button>
      </div>

      <form className="space-y-4">
        <div>
          <label className="mb-2 block text-[10px] font-semibold uppercase tracking-wider text-secondary">
            Full Name
          </label>
          <input
            type="text"
            placeholder="Enter your full name"
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-[10px] font-semibold uppercase tracking-wider text-secondary">
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="Enter phone number"
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-2 block text-[10px] font-semibold uppercase tracking-wider text-secondary">
              Alternate Phone (Optional)
            </label>
            <input
              type="tel"
              placeholder="Alternate phone number"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-[10px] font-semibold uppercase tracking-wider text-secondary">
            House / Flat / Building
          </label>
          <input
            type="text"
            placeholder="House number, flat, building name"
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-2 block text-[10px] font-semibold uppercase tracking-wider text-secondary">
            Street / Area / Locality
          </label>
          <input
            type="text"
            placeholder="Enter street or locality"
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-[10px] font-semibold uppercase tracking-wider text-secondary">
              City
            </label>
            <input
              type="text"
              placeholder="Enter city"
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-2 block text-[10px] font-semibold uppercase tracking-wider text-secondary">
              State
            </label>
            <input
              type="text"
              placeholder="Enter state"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-[10px] font-semibold uppercase tracking-wider text-secondary">
              Pincode
            </label>
            <input
              type="text"
              inputMode="numeric"
              placeholder="Enter pincode"
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-2 block text-[10px] font-semibold uppercase tracking-wider text-secondary">
              Country
            </label>
            <input
              type="text"
              defaultValue="India"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-[10px] font-semibold uppercase tracking-wider text-secondary">
            Save Address As
          </label>

          <div className="flex flex-wrap gap-3">
            {["Home", "Work", "Other"].map((type, index) => (
              <label
                key={type}
                className="flex cursor-pointer items-center gap-2 border border-outline-variant px-4 py-2.5 text-xs text-text has-checked:border-primary has-checked:bg-primary/4"
              >
                <input
                  type="radio"
                  name="addressType"
                  defaultChecked={index === 0}
                  className="accent-primary"
                />
                {type}
              </label>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 border border-outline-variant px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-text transition-colors hover:bg-surface-container"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onClose}
            className="flex-1 bg-primary px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
          >
            Save Address
          </button>
        </div>
      </form>
    </section>
  );
}
