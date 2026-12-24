
import { ICategory } from "@/interface/category";
import Image from "next/image";
import Link from "next/link";


interface CategoryCardProps {
  category: ICategory;
}

export default function CategoryCard({
  category,
}: CategoryCardProps) {
  return (
    <Link
      href={`/shop/category/${category.category_id}`}
      className="group block h-full border border-outline-variant/70 bg-white p-2.5 transition-colors hover:border-accent"
    >
      <div className="relative aspect-square overflow-hidden bg-surface-container">
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="(max-width: 640px) 130px, 180px"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="mt-2">
        <h3 className="font-body text-[11px] font-semibold text-primary transition-colors group-hover:text-accent sm:text-xs">
          {category.name}
        </h3>

        <p className="mt-0.5 font-body text-[10px] text-secondary">
          {category.productCount} {category.countLabel}
        </p>
      </div>
    </Link>
  );
}
