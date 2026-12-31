
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import Breadcrumbs from "@/components/general/breadCrumb";
import { blogs } from "@/constants/blogData";
import BlogCard, { formatDate } from "@/components/blogs/blogCard";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

const getBlog = (slug: string) =>
  blogs.find(
    (blog) => blog.slug === slug && blog.isPublished,
  );

export function generateStaticParams() {
  return blogs
    .filter((blog) => blog.isPublished)
    .map((blog) => ({ slug: blog.slug }));
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlog(slug);

  if (!blog) {
    return { title: "Article Not Found | Skincare" };
  }

  return {
    title: `${blog.title} | Skincare Journal`,
    description: blog.description,
    openGraph: {
      title: blog.title,
      description: blog.description,
      images: [blog.coverImage],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: BlogDetailPageProps) {
  const { slug } = await params;
  const blog = getBlog(slug);

  if (!blog) notFound();

  const related = blogs
    .filter(
      (item) =>
        item.isPublished && item.id !== blog.id,
    )
    .sort(
      (a, b) =>
        Number(b.category === blog.category) -
        Number(a.category === blog.category),
    )
    .slice(0, 3);

  return (
    <>
      {/* Editorial Hero */}
      <section className="relative overflow-hidden border-b border-outline-variant bg-surface-container px-4 py-10 sm:px-6 lg:py-14">
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Article Information */}
          <div>
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Journal", href: "/journal" },
                { label: blog.title },
              ]}
            />

           

            <h1 className="mt-3 font-display text-4xl leading-tight text-text sm:text-5xl">
              {blog.title}
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-secondary sm:text-base">
              {blog.description}
            </p>

            <p className="mt-5 text-[11px] text-secondary">
              {blog.author} <span className="mx-1">·</span>
              {formatDate(blog.publishedAt)}
              <span className="mx-1">·</span>
              {blog.readTime} min read
            </p>
          </div>

          {/* Cover Image */}
          <div className="relative aspect-4/3 overflow-hidden border border-outline-variant">
            <Image
              src={blog.coverImage}
              alt={blog.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 576px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

    
{/* Article Body */}
<main className="bg-surface px-4 py-12 sm:px-6 sm:py-16">
  <div className="mx-auto max-w-6xl">

    {/* Article Content */}
    <div className="max-w-3xl">

      <div className="mb-8">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
          Inside the Journal
        </p>
       
      </div>

      <article
        className="
          text-base leading-8 text-secondary
          sm:text-lg sm:leading-9
          [&_p]:mb-6
          [&_h2]:mb-4 [&_h2]:mt-12
          [&_h2]:font-display [&_h2]:text-2xl
          [&_h2]:font-normal [&_h2]:leading-snug
          [&_h2]:text-text sm:[&_h2]:text-3xl
          [&_h3]:mb-3 [&_h3]:mt-8
          [&_h3]:font-display [&_h3]:text-xl
          [&_h3]:text-text sm:[&_h3]:text-2xl
          [&_ul]:mb-6 [&_ul]:list-disc
          [&_ul]:space-y-2 [&_ul]:pl-6
          [&_ol]:mb-6 [&_ol]:list-decimal
          [&_ol]:space-y-2 [&_ol]:pl-6
          [&_blockquote]:my-10
          [&_blockquote]:border-l-2
          [&_blockquote]:border-primary
          [&_blockquote]:bg-surface-container
          [&_blockquote]:px-6 [&_blockquote]:py-5
          [&_blockquote]:font-display
          [&_blockquote]:text-xl [&_blockquote]:italic
          [&_blockquote]:text-primary
          [&_strong]:font-bold [&_strong]:text-text
          [&_a]:text-primary [&_a]:underline
          [&_img]:my-8 [&_img]:h-auto [&_img]:max-w-full
        "
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />

      <div className="mt-12  pt-6">
        <Link
          href="/journal"
          className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-container"
        >
          <ArrowLeft size={16} />
          Back to Journal
        </Link>
      </div>
    </div>
  </div>

  {/* Related Stories */}
  {related.length > 0 && (
    <section className="mx-auto mt-16 max-w-6xl pt-10">
      <div className="mb-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
          Continue Reading
        </p>
        <h2 className="mt-2 font-display text-2xl text-text sm:text-3xl">
          Related Stories
        </h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((item) => (
          <BlogCard key={item.id} blog={item} />
        ))}
      </div>
    </section>
  )}
</main>

    </>
  );
}
