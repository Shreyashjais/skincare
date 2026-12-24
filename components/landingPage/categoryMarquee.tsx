import { categories } from "@/constants/categoryData";
import Link from "next/link";
import SectionHeader from "../general/sectionHeader";
import CategoryCard from "./categoryCard";
import Marquee from "../general/marquee";

export default function CategoryMarquee() {
  const activeCategories = categories.filter(
    (category) => category.isActive
  );

  // Duplicate categories to fill the marquee track
  const marqueeCategories = [
    ...activeCategories,
    ...activeCategories,
  ];

  return (
    <section className="overflow-hidden bg-surface px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="mb-6 flex items-end justify-between gap-4">
        <SectionHeader
          eyebrow="Formulation Format"
          title="Shop by Category"
        />

        <Link
          href="/shop"
          className="mb-1 shrink-0 border-b border-primary pb-1 font-body text-[10px] font-semibold text-primary transition-colors hover:border-accent hover:text-accent sm:text-xs"
        >
          VIEW ALL
        </Link>
      </div>

      <Marquee
        duration={35}
        gap="12px"
        direction="right"
        className="w-full"
        trackClassName="items-stretch"
      >
        {marqueeCategories.map((category, index) => (
          <div
            key={`${category.id}-${index}`}
            className="w-36.25 shrink-0 sm:w-40 lg:w-45"
          >
            <CategoryCard category={category} />
          </div>
        ))}
      </Marquee>
    </section>
  );
}