"use client";

import { DOTS, usePagination } from "@/hooks/usePagination";

interface PaginateProps {
  current: number;
  total: number;
  pageSize: number;
  onChange: (page: number) => void;
}

export default function Paginate({
  current,
  total,
  pageSize,
  onChange,
}: PaginateProps) {
  const pages = usePagination({ current, total, pageSize });
  const lastPage = Math.ceil(total / pageSize);

  if (!pages.length) return null;

  return (
    <div className="flex items-center justify-center gap-2 mt-8 flex-wrap">
      <button
        disabled={current === 1}
        onClick={() => onChange(current - 1)}
        className={`px-4 h-9 rounded-lg border text-sm font-medium transition bg-[#fbf6f1]
          ${
            current === 1
              ? "cursor-not-allowed text-gray-400 border-gray-200"
              : "border-[#e8dfd7] border-2 cursor-pointer"
          }
        `}
      >
        Previous
      </button>

      {pages.map((page, index) => {
        if (page === DOTS) {
          return (
            <span
              key={index}
              className="px-3 h-9 flex items-center text-gray-400"
            >
              …
            </span>
          );
        }

        return (
          <button
            key={index}
            onClick={() => onChange(page as number)}
            aria-current={page === current ? "page" : undefined}
            className={`w-9 h-9 rounded-lg border text-sm font-medium transition 
              ${
                page === current
                  ? "bg-brand text-white border-brand"
                  : "border-[#e8dfd7] border-2 cursor-pointer"
              }
            `}
          >
            {page}
          </button>
        );
      })}

      <button
        disabled={current === lastPage}
        onClick={() => onChange(current + 1)}
        className={`px-4 h-9 rounded-lg border text-sm font-medium transition bg-[#fbf6f1]
          ${
            current === lastPage
              ? "cursor-not-allowed text-gray-400 border-gray-200"
              : " cursor-pointer border-[#e8dfd7] border-2"
          }
        `}
      >
        Next
      </button>
    </div>
  );
}
