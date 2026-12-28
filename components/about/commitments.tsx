const COMMITMENTS = [
  {
    title: "Barrier-First Philosophy",
    description:
      "Every formula is pH-balanced between 4.8 and 5.4, free from essential oils, drying alcohols and synthetic fragrance.",
  },
  {
    title: "Traceable Cold-Pressed Actives",
    description:
      "We partner directly with organic olive squalane, Nordic oat and meadowfoam growers, testing every harvest for purity.",
  },
  {
    title: "Apothecary Glass & Refills",
    description:
      "All serums, oils and creams are housed in UV-protective recyclable glass with FSC-certified paperboard cartons.",
  },
];

export default function Commitments() {
  return (
    <section className="bg-surface px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <p className="text-[11px] font-bold uppercase text-secondary">Three Commitments</p>
        <h2 className="mt-1 font-display text-2xl sm:text-3xl text-text">How We Formulate</h2>

        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {COMMITMENTS.map((item, index) => (
            <li key={item.title} className="border border-outline-variant bg-surface-container p-5">
              <span className="font-mono text-xs text-text">0{index + 1}</span>
              <h3 className="mt-2 font-display text-lg text-text">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-secondary">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
