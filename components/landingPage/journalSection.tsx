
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
    <section className="bg-surface px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="mx-auto ">

        {/* Section Header */}
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <span className="font-body text-[9px] font-semibold uppercase tracking-[0.12em] text-secondary sm:text-[10px]">
              The Journal
            </span>

            <h2 className="mt-1 font-display text-2xl font-normal leading-tight text-primary sm:text-3xl">
              Notes on Skin & Formulation
            </h2>
          </div>

          <Link
            href="/journal"
            className="mb-1 shrink-0 border-b border-primary pb-1 font-body text-[10px] font-semibold text-primary transition-colors hover:border-accent hover:text-accent sm:text-xs"
          >
            Read All Articles
          </Link>
        </div>

        {/* Article Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {articles.map((article) => (
            <article
              key={article.id}
              className="flex flex-col border border-outline-variant/70 bg-white p-4 sm:p-5"
            >
              <div className="font-body text-[9px] font-semibold uppercase tracking-wide text-secondary sm:text-[10px]">
                {article.category} · {article.readTime}
              </div>

              <h3 className="mt-2 font-display text-lg font-normal leading-snug text-primary sm:text-xl">
                {article.title}
              </h3>

              <p className="mt-2 font-body text-[10px] leading-[1.7] text-secondary sm:text-[11px]">
                {article.description}
              </p>

              <Link
                href={`/journal/${article.slug}`}
                className="mt-4 w-fit border-b border-primary pb-0.5 font-body text-[10px] font-semibold text-primary transition-colors hover:border-accent hover:text-accent"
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
