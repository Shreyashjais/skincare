"use client";

import { useEffect, useRef, useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import { FaInbox } from "react-icons/fa6";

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
  error
}: CustomDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selectedItem = items.find((item) => item.key === selectedKey);
  const displayLabel = selectedItem ? selectedItem.label : label;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative w-full">
      <button
        type="button"
        onClick={() => {
          if (disabled) return;
          setOpen((v) => !v);
        }}
        className={`w-full h-10 lg:h-12 px-3 rounded-xl bg-[#fbf6f1]
          border-2 text-left flex items-center justify-between
          transition outline-none
          ${
            disabled
              ? "opacity-50 cursor-not-allowed"
              : "cursor-pointer"
          }
          ${
            error
              ? "border-brand focus:border-brand"
              : "border-[#e8dfd7] hover:border-brand focus:border-brand"
          }
        `}
      >
        <span className=" text-gray-500 truncate text-xs md:text-sm">
          {displayLabel}
        </span>

        <FaChevronDown
          className={`text-xs md:text-sm text-gray-400 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`absolute z-50 mt-2 w-full max-h-64 overflow-y-auto
  rounded-xl border border-gray-200 bg-[#fffffe] shadow-lg
  transition-all duration-200 ease-out
  ${
    open && !disabled
      ? "opacity-100 translate-y-0 pointer-events-auto"
      : "opacity-0 -translate-y-2 pointer-events-none"
  }`}
      >
        {items.length > 0 ? (
          items.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                onSelect?.(item.key);
                setOpen(false);
              }}
              className={`w-full px-4 py-2 text-left text-sm transition cursor-pointer
              ${
                selectedKey === item.key
                  ? "bg-[#f2dadf] text-brand font-medium"
                  : "hover:bg-[rgba(184,107,120,0.08)]"
              }`}
            >
              {item.label}
            </button>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-6 px-4 text-gray-400">
            <FaInbox className="text-2xl mb-2 opacity-20" />
            <span className="text-xs font-medium">No data found</span>
          </div>
        )}
      </div>
    </div>
  );
}
