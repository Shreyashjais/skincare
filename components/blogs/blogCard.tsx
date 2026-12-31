import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { blogs } from "@/constants/blogData";

export const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));

export default function BlogCard({ blog }: { blog: (typeof blogs)[number] }) {
  return (
    <Link
      href={`/journal/${blog.slug}`}
      className="group flex h-full flex-col border border-outline-variant bg-surface transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-4/3 overflow-hidden bg-surface-container">
        <Image
          src={blog.thumbnail}
          alt={blog.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-primary">{blog.category}</p>
        <h3 className="mt-2 line-clamp-2 min-h-[2lh] font-display text-xl leading-snug text-text group-hover:text-primary">
          {blog.title}
        </h3>
        <p className="mt-2 line-clamp-3 min-h-[3lh] text-sm leading-6 text-secondary">{blog.description}</p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-xs text-secondary">
          <span>
            {formatDate(blog.publishedAt)} · {blog.readTime} min read
          </span>
          <ArrowRight size={16} className="shrink-0 text-primary transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}