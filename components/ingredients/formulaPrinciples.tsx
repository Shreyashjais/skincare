const PRINCIPLES = [
  { title: "Zero Synthetic Fragrance", text: "We never mask formulas with parfum or sensitising masking scents." },
  { title: "No Essential Oils", text: "Free from volatile citrus, lavender and eucalyptus distillates." },
  { title: "pH-Calibrated", text: "Every water-based formula is tested between pH 4.8 and 5.4." },
];

export default function FormulaPrinciples() {
  return (
    <section className="border-t border-outline-variant bg-surface-container px-4 py-8 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
        {PRINCIPLES.map((item) => (
          <div key={item.title}>
            <h2 className="text-sm font-bold text-text">{item.title}</h2>
            <p className="mt-1 text-xs leading-5 text-secondary">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
