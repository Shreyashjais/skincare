"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

type Item = {
  key: string;
  label: string;
};

interface CustomDropdownProps {
  items: Item[];
  label: string | number;
  onSelect?: (key: string) => void;
  selectedKey?: string;
  disabled?: boolean;
  error?: string;
}

export default function CustomDropdown({
  items,
  label,
  onSelect,
  selectedKey,
  disabled,
  error,
}: CustomDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selectedItem = items.find((item) => item.key === selectedKey);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      ref={ref}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      className="relative w-full"
    >
      <button
        type="button"
        disabled={disabled}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className={`flex h-9 w-full cursor-pointer items-center justify-between gap-2 border bg-surface px-3 text-left text-xs font-normal text-primary transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 ${
          error ? "border-error" : open ? "border-primary" : "border-outline-variant"
        }`}
      >
        <span className="truncate">{selectedItem?.label ?? label}</span>
        <ChevronDown
          className={`size-4 shrink-0 text-secondary transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* invisible also removes closed options from keyboard focus */}
      <div
        className={`absolute right-0 z-30 mt-1 max-h-64 w-full overflow-y-auto border border-outline-variant bg-surface py-1 shadow-lg transition-all duration-200 ${
          open && !disabled ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        {items.length === 0 && (
          <p className="px-3 py-4 text-center text-xs text-secondary">No data found</p>
        )}

        {items.map((item) => {
          const isSelected = item.key === selectedKey;

          return (
            <button
              key={item.key}
              type="button"
              aria-current={isSelected || undefined}
              onClick={() => {
                onSelect?.(item.key);
                setOpen(false);
              }}
              className={`flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left text-xs font-normal transition-colors ${
                isSelected ? "bg-secondary-container font-bold" : "hover:bg-surface-container"
              }`}
            >
              {item.label}
              {isSelected && <Check className="size-3.5 shrink-0" />}
            </button>
          );
        })}
      </div>

      {error && <p className="mt-1 text-xs font-normal text-error">{error}</p>}
    </div>
  );
}
