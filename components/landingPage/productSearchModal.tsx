"use client";

import { useMemo, useState } from "react";
import { Modal } from "antd";
import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { products } from "@/constants/productData";

interface ProductSearchModalProps {
  open: boolean;
  onClose: () => void;
}

const formatPrice = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const inputClass =
  "w-full border border-outline-variant bg-white py-3 pl-10 pr-10 text-base font-normal text-text outline-none placeholder:text-secondary/70 focus:border-primary sm:text-sm [&::-webkit-search-cancel-button]:appearance-none";

export default function ProductSearchModal({
  open,
  onClose,
}: ProductSearchModalProps) {
  const [query, setQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();

    if (!searchTerm) return [];

    return products
      .filter((product) => product.isActive)
      .filter((product) =>
        [
          product.name,
          product.category,
          product.description,
          ...product.concerns,
          ...product.ingredients,
        ]
          .join(" ")
          .toLowerCase()
          .includes(searchTerm),
      )
      .slice(0, 8);
  }, [query]);

  const handleClose = () => {
    setQuery("");
    onClose();
  };

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      footer={null}
      closeIcon={<X className="size-5 text-text" />}
      centered
      width={680}
      title={
        <div className="font-display text-xl font-normal text-text">
          Search Products
        </div>
      }
      styles={{
        body: {
          height: "min(560px, 65dvh)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        },
      }}
    >
      <div className="relative my-3 shrink-0">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-secondary" />

        <input
          type="search"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search serums, cleansers, ingredients..."
          aria-label="Search products"
          className={inputClass}
        />

        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-secondary transition-colors hover:text-primary"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {!query.trim() ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <Search className="mb-3 size-7 text-outline" />
            <p className="text-sm text-secondary">
              Search for your skincare essentials.
            </p>
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="flex flex-col divide-y divide-outline-variant/60">
            {filteredProducts.map((product) => (
              <Link
                key={product.id}
                href={`/shop/${product.slug}`}
                onClick={handleClose}
                className="group flex gap-4 py-3 transition-colors hover:bg-surface-container/50"
              >
                <div className="relative size-20 shrink-0 overflow-hidden bg-surface-container sm:size-24">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="96px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-center">
                  <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-secondary">
                    {product.category}
                  </span>
                  <h3 className="mt-1 font-display text-base text-text transition-colors  sm:text-lg">
                    {product.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-5 text-secondary sm:text-xs">
                    {product.description}
                  </p>
                  <span className="mt-2 text-xs font-bold text-text">
                    {formatPrice.format(product.price)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <p className="font-display text-lg text-text">No products found</p>
            <p className="mt-2 text-xs text-secondary">
              Try another product name, category, or ingredient.
            </p>
          </div>
        )}
      </div>
    </Modal>
  );
}
