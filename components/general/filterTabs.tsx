"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

export interface FilterTab {
  label: string;
  value: string;
}

interface FilterTabsProps {
  tabs: FilterTab[];
  paramKey: string;
  defaultValue?: string;
  label?: string;
}

export default function FilterTabs({
  tabs,
  paramKey,
  defaultValue = "all",
  label = "Filter",
}: FilterTabsProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const active = searchParams.get(paramKey) ?? defaultValue;

  const createHref = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value === defaultValue) params.delete(paramKey);
    else params.set(paramKey, value);
    params.delete("page");

    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  };

  return (
    <nav aria-label={label} className="flex flex-wrap gap-2 p-1">
      {tabs.map((tab) => {
        const isActive = tab.value === active;
        return (
          <Link
            key={tab.value}
            href={createHref(tab.value)}
            scroll={false}
            aria-current={isActive ? "true" : undefined}
            className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold tracking-wide transition-colors ${
              isActive
                ? "border-primary bg-primary text-white"
                : "border-outline-variant bg-white text-primary "
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
