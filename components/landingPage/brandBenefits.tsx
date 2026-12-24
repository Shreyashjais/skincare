
import {
  BadgeCheck,
  Leaf,
  Recycle,
  Truck,
} from "lucide-react";

const benefits = [
  {
    icon: BadgeCheck,
    title: "Dermatologist Tested",
    description:
      "Formulated without synthetic fragrance or essential oils.",
  },
  {
    icon: Leaf,
    title: "Cold-Pressed Actives",
    description:
      "Traceable botanicals harvested at peak potency.",
  },
  {
    icon: Recycle,
    title: "Recyclable Glass",
    description:
      "UV-protective apothecary vessels with FSC packaging.",
  },
  {
    icon: Truck,
    title: "30-Day Guarantee",
    description:
      "Complimentary returns if your skin is not visibly calmer.",
  },
];

export default function BrandBenefits() {
  return (
    <section className="w-full border-y border-outline-variant/70 bg-surface px-5 py-6 sm:px-8 lg:px-10">
      <div className="mx-auto grid  grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-7 lg:grid-cols-4 lg:gap-8">
        {benefits.map((benefit) => {
          const Icon = benefit.icon;

          return (
            <div
              key={benefit.title}
              className="flex items-start gap-3"
            >
              <Icon
                className="mt-0.5 size-4 shrink-0 text-secondary"
                strokeWidth={1.7}
                aria-hidden="true"
              />

              <div className="min-w-0">
                <h3 className="font-display text-sm font-medium leading-tight text-primary">
                  {benefit.title}
                </h3>

                <p className="mt-1 max-w-60 font-body text-[10px] leading-[1.6] text-secondary sm:text-[11px]">
                  {benefit.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
