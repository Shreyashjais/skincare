
import Image from "next/image";

const philosophy = {
  eyebrow: "A Note on Our Philosophy",
  quote:
    "Skin thrives when we stop overwhelming it and return to what it recognizes.",
  description:
    "We founded Skincare around a quiet conviction: daily skincare should feel restorative, never clinical or hurried. Every formula pairs cold-pressed botanical lipids with bio-identical ceramides in concentrations calibrated for sensitive, reactive barriers.",
  image: "/assets/philosophy.jpg",
};

const principles = [
  {
    title: "Small-Batch",
    description: "Poured monthly for peak botanical freshness.",
  },
  {
    title: "Zero Fragrance",
    description: "Free from synthetic scent and drying alcohols.",
  },
  {
    title: "Barrier-First",
    description: "pH-balanced to respect your acid mantle.",
  },
];

export default function BrandPhilosophy() {
  return (
    <section className="bg-surface px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">

        {/* Editorial Image */}
        <div className="relative mx-auto aspect-3/4 w-full max-w-105 overflow-hidden bg-surface-container">
          <Image
            src={philosophy.image}
            alt="A woman enjoying a gentle skincare ritual"
            fill
            sizes="(max-width: 1024px) 90vw, 420px"
            className="object-cover"
          />
        </div>

        {/* Philosophy Content */}
        <div className="mx-auto w-full max-w-2xl">

          <span className="font-body text-[10px] font-semibold uppercase tracking-[0.12em] text-secondary">
            {philosophy.eyebrow}
          </span>

          <h2 className="mt-3 font-display text-3xl font-normal leading-[1.15] tracking-tight text-primary sm:text-4xl lg:text-[40px]">
            “{philosophy.quote}”
          </h2>

          <p className="mt-5 font-body text-xs leading-6 text-secondary sm:text-sm sm:leading-7">
            {philosophy.description}
          </p>

          {/* Brand Principles */}
          <div className="mt-6 grid grid-cols-1 gap-5 border-t border-outline-variant pt-5 sm:grid-cols-3 sm:gap-4">
            {principles.map((principle) => (
              <div key={principle.title}>
                <h3 className="font-body text-[11px] font-bold text-primary sm:text-xs">
                  {principle.title}
                </h3>

                <p className="mt-1 font-body text-[10px] leading-[1.6] text-secondary sm:text-[11px]">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
