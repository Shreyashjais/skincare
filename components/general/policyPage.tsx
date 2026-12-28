import { ReactNode } from "react";

interface PolicyPageProps {
  eyebrow: string;
  title: string;
  meta: string;
  sections: { title: string; body: string }[];
  children?: ReactNode; 
}

export default function PolicyPage({ eyebrow, title, meta, sections, children }: PolicyPageProps) {
  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
      <header className="border-b border-outline-variant pb-6">
        <p className="text-[11px] font-bold uppercase text-secondary">{eyebrow}</p>
        <h1 className="mt-1 font-display text-3xl leading-tight sm:text-4xl text-text">{title}</h1>
        <p className="mt-2 text-xs text-secondary">{meta}</p>
      </header>

      {children}

      {sections.map((section, index) => (
        <section key={section.title} className="mt-7">
          <h2 className="font-display text-lg sm:text-xl text-text">
            {index + 1}. {section.title}
          </h2>
          <p className="mt-2 text-sm leading-6 text-secondary">{section.body}</p>
        </section>
      ))}
    </article>
  );
}
