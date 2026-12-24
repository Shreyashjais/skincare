
import Image from "next/image";

const benefits = [
  {
    number: "01",
    title: "Two Complimentary Barrier Samples",
    description:
      "Included automatically in every order so you can patch-test before opening full sizes.",
  },
  {
    number: "02",
    title: "15% Savings on Curated Trios",
    description:
      "Pair cleanser, serum, and ceramide cream for complete morning-to-evening equilibrium.",
  },
  {
    number: "03",
    title: "Complimentary Shipping Over $95",
    description:
      "Carbon-neutral dispatch in recyclable FSC-certified packaging.",
  },
];

export default function RitualBenefits() {
  return (
    <section className="bg-surface px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">

        {/* Benefits Content */}
        <div className="w-full">
          <span className="font-body text-[10px] font-semibold uppercase tracking-[0.12em] text-secondary">
            The Skincare Standard
          </span>

          <h2 className="mt-2 font-display text-2xl font-normal leading-tight text-primary sm:text-3xl">
            Rituals You Look Forward To
          </h2>

          <div className="mt-5 border-t border-outline-variant">
            {benefits.map((benefit) => (
              <div
                key={benefit.number}
                className="flex gap-4 border-b border-outline-variant py-4 sm:gap-5"
              >
                <span className="pt-0.5 font-body text-[10px] text-secondary">
                  {benefit.number}
                </span>

                <div>
                  <h3 className="font-display text-sm font-semibold text-primary sm:text-base">
                    {benefit.title}
                  </h3>

                  <p className="mt-1 font-body text-[10px] leading-[1.7] text-secondary sm:text-[11px]">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lifestyle Image */}
        <div className="relative aspect-[1.3/1] w-full overflow-hidden border border-outline-variant/60">
          <Image
            src="/assets/ritual.jpg"
            alt="Skincare ritual and daily beauty routine"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

      </div>
    </section>
  );
}
