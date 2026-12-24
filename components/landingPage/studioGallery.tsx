import Image from "next/image";

const gallery = [
  {
    id: "studio_001",
    title: "Inside the Formulation Studio",
    subtitle: "Cold-pressed lipids & small-batch glass vessels",
    image: "/assets/set.jpg",
    alt: "Skincare products arranged on a natural stone surface",
    sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 66vw",
  },
  {
    id: "studio_002",
    title: "Texture Study",
    subtitle: "Whipped ceramide & squalane",
    image: "/assets/footer2.jpg",
    alt: "Close-up of skincare cream and golden oil droplets",
    sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  },
];

export default function StudioGallery() {
  return (
    <section className="bg-background px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="mx-auto grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-4 lg:grid-cols-[2fr_1fr]">
        {gallery.map((item) => (
          <article key={item.id} className="min-w-0">
            <div className="relative aspect-[1.78/1] w-full overflow-hidden border border-outline-variant/60 bg-surface-container lg:aspect-auto lg:h-[clamp(20rem,34vw,36rem)]">
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes={item.sizes}
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            </div>
            <div className="mt-2 flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
              <h3 className="font-body text-[10px] font-bold text-primary sm:text-[11px]">
                {item.title}
              </h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
