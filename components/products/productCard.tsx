"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Star } from "lucide-react";
import { IProduct } from "@/interface/product";

interface ProductCardProps {
  product: IProduct;
  onAddToBag: (product: IProduct) => void;
}

export default function ProductCard({ product, onAddToBag }: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false); // TODO: save to your wishlist
  const available = product.isActive && product.inStock !== false;
  const price = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: product.currency,
    maximumFractionDigits: 0,
  }).format(product.price);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden border border-outline-variant/70 bg-surface">
      <button
        type="button"
        onClick={() => setWishlisted((value) => !value)}
        aria-label={`Wishlist ${product.name}`}
        aria-pressed={wishlisted}
        className="absolute right-2 top-2 z-10 grid size-8 place-items-center rounded-full bg-white text-primary shadow-sm transition-transform hover:scale-110 active:scale-95"
      >
        <Heart className={`size-4 ${wishlisted ? "fill-primary" : ""}`} />
      </button>

      <Link href={`/product/${product.slug}`} className="relative block aspect-square overflow-hidden bg-surface-container">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        {product.badge && (
          <span className="absolute left-2 top-2 max-w-[calc(100%-3.5rem)] truncate bg-secondary-container px-2 py-1 text-[9px] font-bold uppercase tracking-wide sm:text-[10px]">
            {product.badge}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-2.5 sm:p-3">
        <div className="flex items-center justify-between gap-1 text-[9px] sm:text-[10px]">
          <span className="min-w-0 truncate text-secondary">
            {product.size} · {product.category}
          </span>
          <span className="flex shrink-0 items-center gap-1">
            <Star className="size-3 fill-primary" />
            {product.rating.toFixed(1)}
            <span className="text-secondary">({product.reviewCount})</span>
          </span>
        </div>

        <Link href={`/product/${product.slug}`}>
          <h3 className="mt-1 line-clamp-1 font-display text-sm font-medium transition-colors group-hover:text-accent sm:text-base">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 line-clamp-2 min-h-[2lh] text-[10px] leading-normal text-secondary sm:text-[11px]">
          {product.description}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-outline-variant/60 px-2.5 py-2 sm:px-3 sm:py-2.5">
        <span className="text-xs font-bold sm:text-sm">{price}</span>
        <button
          type="button"
          disabled={!available}
          onClick={() => onAddToBag(product)}
          className="shrink-0 bg-primary px-3 py-2 text-[10px] font-bold text-white transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50 sm:px-4 sm:text-[11px]"
        >
          {available ? "Add to Bag" : "Sold Out"}
        </button>
      </div>
    </article>
  );
}