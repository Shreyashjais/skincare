import { categories } from "@/constants/categoryData";
import { concerns } from "@/constants/concernData";

import SectionHeader from "@/components/general/sectionHeader";
import CategoryCard from "../landingPage/categoryCard";
import ConcernCard from "../landingPage/concernCard";

export default function CategorySections() {
  const activeCategories = categories.filter(
    (category) => category.isActive
  );

  const activeConcerns = concerns.filter(
    (concern) => concern.isActive
  );

  return (
    <>
      {/* Shop by Category */}
      <section className="bg-surface px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <div className="mb-6">
          <SectionHeader
            eyebrow="Explore Our Range"
            title="Shop by Category"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
          {activeCategories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
            />
          ))}
        </div>
      </section>

      {/* Shop by Skin Concern */}
      <section className="bg-background px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <div className="mb-6">
          <SectionHeader
            eyebrow="Skincare That Understands You"
            title="Shop by Skin Concern"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          {activeConcerns.map((concern) => (
            <ConcernCard
              key={concern.id}
              concern={concern}
            />
          ))}
        </div>
      </section>
    </>
  );
}