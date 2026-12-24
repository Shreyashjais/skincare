
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IConcern } from "@/interface/concern";

interface ConcernCardProps {
  concern: IConcern;
}

export default function ConcernCard({ concern }: ConcernCardProps) {
  return (
    <Link
      href={`/shop/concerns/${concern.concern_id}`}
      className="group flex h-full min-h-[350px] flex-col overflow-hidden border border-outline-variant/70 bg-surface transition-colors hover:border-accent"
    >
      {/* Image */}
      <div className="relative aspect-[1/1.05] w-full shrink-0 overflow-hidden bg-surface-container">
        <Image
          src={concern.image}
          alt={concern.title}
          fill
          sizes="(max-width: 640px) 75vw, (max-width: 1024px) 35vw, 230px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-3 sm:p-3.5">
        {/* Fixed-height title area */}
        <h3 className="line-clamp-2 min-h-11 font-display text-base font-normal leading-snug text-primary transition-colors group-hover:text-accent sm:text-lg">
          {concern.title}
        </h3>

        {/* Fixed-height description area */}
        <p className="mt-1.5 line-clamp-3 min-h-[3.3rem] font-body text-[10px] leading-[1.6] text-secondary sm:text-[11px]">
          {concern.description}
        </p>

        {/* Product Count */}
        <div className="mt-auto flex items-center gap-1.5 border-t border-outline-variant/60 pt-3 font-body text-[10px] font-semibold uppercase tracking-wide text-primary">
          <span>{concern.productCount} Products</span>

          <ArrowRight
            size={13}
            strokeWidth={1.6}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </div>
      </div>
    </Link>
  );
}
