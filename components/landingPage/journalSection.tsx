import Link from "next/link";

const articles = [
  {
    id: "article_001",
    category: "Barrier Science",
    readTime: "4 Min Read",
    title: "Why Fewer Actives Often Yield Calmer Skin",
    description:
      "Understanding over-exfoliation and how lipid-first routines rebuild resilience.",
    slug: "why-fewer-actives-yield-calmer-skin",
  },
  {
    id: "article_002",
    category: "Ingredients",
    readTime: "5 Min Read",
    title: "Squalane vs. Facial Oils: When to Layer Each",
    description:
      "A practical guide to humectants, emollients, and occlusives in seasonal weather.",
    slug: "squalane-vs-facial-oils",
  },
  {
    id: "article_003",
    category: "Daily Ritual",
    readTime: "3 Min Read",
    title: "Designing an Unhurried Evening Cleanse",
    description:
      "How water temperature, pH balance, and gentle massage protect your acid mantle.",
    slug: "designing-an-unhurried-evening-cleanse",
  },
];

export default function JournalSection() {
  return (
    <section className="bg-surface px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <div>
            <span className="font-body text-[10px] font-semibold uppercase tracking-[0.12em] text-secondary">
              The Journal
            </span>

            <h2 className="mt-2 font-display text-2xl font-normal leading-tight text-text sm:text-3xl">
              Notes on Skin & Formulation
            </h2>
          </div>

          <Link
            href="/journal"
            className="mb-1 w-fit shrink-0 border-b border-primary pb-1 font-body text-[11px] font-semibold uppercase tracking-[0.08em] text-text transition-colors hover:border-accent hover:text-accent sm:text-xs"
          >
            Read All Articles
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {articles.map((article) => (
            <article
              key={article.id}
              className="flex flex-col border border-outline-variant/70 bg-white p-5 sm:p-6"
            >
              <div className="font-body text-[10px] font-semibold uppercase tracking-wide text-secondary">
                {article.category} · {article.readTime}
              </div>

              <h3 className="mt-3 font-display text-lg font-normal leading-snug text-text sm:text-xl">
                {article.title}
              </h3>

              <p className="mt-3 font-body text-xs leading-7 text-secondary sm:text-sm">
                {article.description}
              </p>

              <Link
                href={`/journal/${article.slug}`}
                className="mt-auto w-fit border-b border-primary pb-1 pt-5 font-body text-[11px] font-semibold uppercase tracking-wide text-text transition-colors hover:border-accent hover:text-accent"
              >
                Read Essay
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}