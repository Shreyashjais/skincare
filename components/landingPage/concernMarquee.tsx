import { concerns } from "@/constants/concernData";
import SectionHeader from "../general/sectionHeader";
import Marquee from "../general/marquee";
import ConcernCard from "./concernCard";

export default function ConcernMarquee() {
  const activeConcerns = concerns.filter((concern) => concern.isActive);
  const marqueeConcerns = [...activeConcerns, ...activeConcerns];

  return (
    <section className="overflow-hidden bg-surface px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeader
          eyebrow="Targeted Solutions"
          title="Shop by Skin Concern"
        />
      </div>
      <Marquee
        duration={40}
        gap="12px"
        direction="left"
        className="w-full"
        trackClassName="items-stretch"
      >
        {marqueeConcerns.map((concern, index) => (
          <div
            key={`${concern.id}-${index}`}
            className="w-47.5 shrink-0 sm:w-51.25 lg:w-56.25"
          >
            <ConcernCard concern={concern} />
          </div>
        ))}
      </Marquee>
    </section>
  );
}
