import { Heart } from "lucide-react";
import Link from "next/link";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { label: "Shop All", href: "/shop" },
      { label: "Bestsellers", href: "/shop/bestsellers" },
      { label: "Collections", href: "/collections" },
      { label: "Bundles & Gift Sets", href: "/shop/bundles" },
    ],
  },
  {
    title: "Brand",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Philosophy", href: "/philosophy" },
      { label: "Ingredients & Science", href: "/ingredients" },
      { label: "Journal", href: "/journal" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQs", href: "/faqs" },
      { label: "Shipping & Returns", href: "/shipping-returns" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface-container text-primary">
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 px-5 py-12 md:grid-cols-3 lg:grid-cols-4 lg:px-6 lg:py-16">
        <div className="col-span-full lg:col-span-1">
          <Link
            href="/"
            className="font-display text-2xl uppercase tracking-wide"
          >
            Rhode
          </Link>
          <p className="mt-3 max-w-xs text-sm text-primary-container">
            Editorial botanical skincare crafted for barrier health and
            unhurried daily rituals.
          </p>
        </div>

        {COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="text-sm font-bold uppercase">{column.title}</h2>
            <ul className="mt-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-1.5 text-sm text-primary-container transition-colors hover:text-primary hover:underline lg:py-0.5"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="flex flex-col gap-2 border-t border-outline-variant px-5 py-6 text-sm text-primary-container sm:flex-row sm:items-center sm:justify-between lg:px-6 lg:py-8">
        <p>© 2026 Skincare. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Made with
          <Heart size={12} className="fill-current text-primary" />
          in India
        </p>
      </div>
    </footer>
  );
}
