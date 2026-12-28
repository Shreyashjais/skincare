import { IProduct } from "@/interface/product";
import Image from "next/image";
import Link from "next/link";

interface CollectionCardProps {
  product: IProduct;
}

export default function CollectionCard({
  product,
}: CollectionCardProps) {
  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden border border-outline-variant/70 bg-white transition-colors hover:border-accent"
    >
      <div className="relative aspect-[1.58/1] overflow-hidden bg-surface-container">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <h3 className="font-display text-base font-normal leading-snug text-text transition-colors sm:text-lg">
          {product.name}
        </h3>

        <p className="mt-1.5 font-body text-[11px] leading-[1.6] text-secondary sm:text-xs">
          {product.description}
        </p>
      </div>
    </Link>
  );
}