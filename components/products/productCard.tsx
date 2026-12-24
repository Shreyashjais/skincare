
"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { IProduct } from "@/interface/product";


interface ProductCardProps {
  product: IProduct;
  onAddToBag: (product: IProduct) => void;
}

export default function ProductCard({
  product,
  onAddToBag,
}: ProductCardProps) {
  const price = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: product.currency,
    maximumFractionDigits: 2,
  }).format(product.price);

  return (
    <article className="group flex h-full flex-col overflow-hidden border border-outline-variant/70 bg-surface">
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-square overflow-hidden bg-surface-container"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        {product.badge && (
          <span className="absolute left-2 top-2 bg-secondary-container px-2 py-1 font-body text-[9px] font-bold uppercase tracking-wide text-primary sm:left-3 sm:top-3 sm:text-[10px]">
            {product.badge}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-2.5 sm:p-3">
        <div className="flex items-center justify-between gap-1">
          <span className="min-w-0 truncate font-body text-[9px] text-secondary sm:text-[10px]">
            {product.size} · {product.category}
          </span>

          <div className="flex shrink-0 items-center gap-1 font-body text-[9px] text-primary sm:text-[10px]">
            <Star className="size-3 fill-primary text-primary" />
            <span>{product.rating.toFixed(1)}</span>
            <span className="text-secondary">
              ({product.reviewCount})
            </span>
          </div>
        </div>

        <Link href={`/product/${product.slug}`}>
          <h3 className="mt-1 line-clamp-1 font-display text-sm font-medium text-primary transition-colors group-hover:text-accent sm:text-base">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 line-clamp-2 min-h-7 font-body text-[10px] leading-normal text-secondary sm:text-[11px]">
          {product.description}
        </p>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-outline-variant/60 px-2.5 py-2 sm:px-3 sm:py-2.5">
        <span className="font-body text-xs font-bold text-primary sm:text-sm">
          {price}
        </span>

        <button
          type="button"
          disabled={!product.isActive}
          onClick={() => onAddToBag(product)}
          className="shrink-0 bg-primary px-3 py-2 font-body text-[10px] font-semibold text-white transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50 sm:px-4 sm:text-[11px]"
        >
          {product.isActive ? "Add to Bag" : "Unavailable"}
        </button>
      </div>
    </article>
  );
}
