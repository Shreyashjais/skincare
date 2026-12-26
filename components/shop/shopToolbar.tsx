"use client";

import { useState } from "react";
import { ConfigProvider, Drawer } from "antd";
import { SlidersHorizontal } from "lucide-react";
import { SORT_OPTIONS } from "@/constants/filterData";
import CustomDropdown from "@/components/general/customDropdown";
import FilterPanel from "./filterPanel";
import { useQueryParams } from "@/hooks/useQueryParams";

export default function ShopToolbar({ shown, total }: { shown: number; total: number }) {
  const [open, setOpen] = useState(false);
  const { params, update } = useQueryParams();

  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open filters"
        className="grid size-9 shrink-0 place-items-center border border-outline-variant bg-white lg:hidden"
      >
        <SlidersHorizontal className="size-4" />
      </button>

      <p className="mr-auto text-xs text-secondary">
        Showing {shown} of {total}
        <span className="max-sm:hidden"> formulations</span>
      </p>

      <div className="flex items-center gap-2 text-xs font-bold">
        <span className="max-sm:sr-only">Sort :</span>
        <div className="w-40 sm:w-44">
          <CustomDropdown
            label="Featured"
            items={SORT_OPTIONS.map(({ value, label }) => ({ key: value, label }))}
            selectedKey={params.get("sort") ?? "featured"}
            onSelect={(key) =>
              update((next) => {
                if (key === "featured") next.delete("sort");
                else next.set("sort", key);
              })
            }
          />
        </div>
      </div>

      <ConfigProvider
        theme={{ token: { colorPrimary: "#241E18", colorBgElevated: "#FBF9F5", fontFamily: "var(--font-body)" } }}
      >
        <Drawer
          title="Filters"
          placement="left"
          closable={{ placement: "end" }}
          open={open}
          onClose={() => setOpen(false)}
          rootClassName="lg:hidden"
          styles={{ wrapper: { width: "85%", maxWidth: 360 } }}
        >
          <FilterPanel />
        </Drawer>
      </ConfigProvider>
    </div>
  );
}