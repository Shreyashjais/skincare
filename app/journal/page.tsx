import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import Breadcrumbs from "@/components/general/breadCrumb";
import ShopBanner from "@/components/shop/shopBanner";
import { blogs } from "@/constants/blogData";
import BlogCard, { formatDate } from "@/components/blogs/blogCard";

export const metadata: Metadata = {
  title: "Journal | Skincare",
  description:
    "Explore skincare insights, ingredient guides and thoughtful rituals for healthy skin.",
};

export default function JournalPage() {
  const published = blogs
    .filter((blog) => blog.isPublished)
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() -
        new Date(a.publishedAt).getTime(),
    );

  const featured = published.find((blog) => blog.isFeatured);

  const rest = published.filter((blog) => blog.id !== featured?.id);

  return (
    <>
      <ShopBanner
        breadcrumb={
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Journal" },
            ]}
          />
        }
        title="A Thoughtful Approach to Skincare"
        description="Explore the science behind healthy skin, discover ingredients that make a difference, and find inspiration for more intentional everyday skincare rituals."
      />

      <main className="mx-auto w-full max-w-7xl space-y-14 px-4 py-10 sm:px-6 sm:py-12 lg:space-y-20 lg:px-8 lg:py-16">
        {/* Featured Article */}
        {featured && (
          <section>
            <div className="mb-6 flex items-center justify-between pb-3">
              <h2 className="font-display text-2xl text-text">
                Featured Story
              </h2>

              <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                Editor&apos;s Pick
              </span>
            </div>

            <Link
              href={`/journal/${featured.slug}`}
              className="group grid overflow-hidden border border-outline-variant bg-surface-container md:grid-cols-2"
            >
              <div className="relative aspect-4/3 overflow-hidden md:aspect-auto md:min-h-104">
                <Image
                  src={featured.coverImage}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col justify-center p-6 sm:p-10">
                <p className="text-xs font-bold uppercase tracking-wider text-primary">
                  {featured.category}
                </p>

                <h3 className="mt-3 font-display text-3xl leading-tight text-text transition-colors group-hover:text-primary sm:text-4xl">
                  {featured.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-secondary">
                  {featured.description}
                </p>

                <p className="mt-5 text-xs text-secondary">
                  {featured.author} · {formatDate(featured.publishedAt)} ·{" "}
                  {featured.readTime} min read
                </p>

                <span className="mt-7 flex items-center gap-2 text-sm font-bold text-primary">
                  Read article
                  <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          </section>
        )}

        {/* Latest Stories */}
        <section>
          <div className="mb-6 flex items-center justify-between pb-3">
            <h2 className="font-display text-2xl text-text">
              Latest Stories
            </h2>

            <span className="text-[10px] text-secondary">
              {rest.length} Articles
            </span>
          </div>

          {rest.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          ) : (
            <p className="py-12 text-center text-sm text-secondary">
              More stories coming soon.
            </p>
          )}
        </section>
      </main>
    </>
  );
}