
"use client";

import { Check, Pencil } from "lucide-react";

export interface IAddress {
  id: string;
  name: string;
  phone: string;
  type: "Home" | "Work" | "Other";
  addressLine: string;
  city: string;
  state: string;
  pincode: string;
}

interface AddressCardProps {
  address: IAddress;
  selected: boolean;
  onSelect: () => void;
  onEdit?: () => void;
}

export default function AddressCard({
  address,
  selected,
  onSelect,
  onEdit,
}: AddressCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`w-full border p-4 text-left transition-colors ${
        selected
          ? "border-primary bg-primary/3"
          : "border-outline-variant bg-surface hover:border-primary/50"
      }`}
    >
      <div className="flex items-start gap-3">
        <span
          className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border ${
            selected
              ? "border-primary bg-primary text-white"
              : "border-outline-variant"
          }`}
        >
          {selected && <Check size={12} />}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-semibold text-text">
              {address.name}
            </h3>

            <span className="bg-surface-container px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-secondary">
              {address.type}
            </span>

            {selected && (
              <span className="text-[9px] font-semibold uppercase tracking-wider text-primary">
                Selected
              </span>
            )}
          </div>

          <p className="mt-2 text-xs leading-relaxed text-secondary">
            {address.addressLine}, {address.city}, {address.state} -{" "}
            {address.pincode}
          </p>

          <p className="mt-2 text-xs text-secondary">
            Phone: {address.phone}
          </p>
        </div>

        {onEdit && (
          <span
            role="presentation"
            className="flex shrink-0 items-center gap-1 text-[10px] font-semibold text-primary"
          >
            <Pencil size={12} />
            Edit
          </span>
        )}
      </div>
    </button>
  );
}
