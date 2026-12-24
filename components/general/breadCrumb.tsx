"use client";

import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  if (!items?.length) return null;

  return (
    <nav aria-label="Breadcrumb" className="w-full mt-2 mb-6">
      <ol className="flex items-center flex-wrap text-sm text-gray-500">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={index} className="flex items-center">
              {!isLast && item.href ? (
                <Link
                  href={item.href}
                  className="font-medium hover:text-[#2d2d2d] transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="font-medium text-[#2d2d2d]">
                  {item.label}
                </span>
              )}

              {!isLast && <span className="mx-2 text-gray-500">{"/"}</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
