"use client";

import { FILTER_GROUPS } from "@/constants/filterData";
import { useQueryParams } from "@/hooks/useQueryParams";


export default function FilterPanel() {
  const { params, update } = useQueryParams();
  const selected = (key: string) => params.get(key)?.split(",") ?? [];

  const toggle = (key: string, value: string) =>
    update((next) => {
      const values = next.get(key)?.split(",") ?? [];
      const result = values.includes(value)
        ? values.filter((item) => item !== value)
        : [...values, value];

      if (result.length) next.set(key, result.join(","));
      else next.delete(key);
    });

  const reset = () =>
    update((next) => FILTER_GROUPS.forEach((group) => next.delete(group.key)));

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-text">Filter By</h2>
        <button type="button" onClick={reset} className="text-xs text-secondary underline">
          Reset
        </button>
      </div>

      {FILTER_GROUPS.map((group) => (
        <fieldset key={group.key} className="border-b border-outline-variant py-4 last:border-0">
          <legend className="float-left mb-2 w-full text-[11px] font-bold uppercase text-text">
            {group.title}
          </legend>

          {group.options.map((option) => (
            <label key={option.value} className="flex w-full text-text cursor-pointer items-center gap-2 py-1.5 text-sm lg:py-1 lg:text-xs">
              <input
                type="checkbox"
                checked={selected(group.key).includes(option.value)}
                onChange={() => toggle(group.key, option.value)}
                className="size-4 accent-primary text-text cursor-pointer"
              />
              {option.label}
            </label>
          ))}
        </fieldset>
      ))}
    </div>
  );
}