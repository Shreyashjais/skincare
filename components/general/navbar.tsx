"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import MobileSidebar from "./mobileSidebar";

const NAV_LINKS = [
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/collections" },
  { label: "Ingredients", href: "/ingredients" },
  { label: "Journal", href: "/journal" },
  { label: "About", href: "/about" },
];

const iconButton =
  "relative grid size-10 place-items-center rounded-full transition-colors hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-accent";

export default function Navbar({ cartCount = 2 }: { cartCount?: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <p className="bg-primary px-4 py-2 text-center text-[11px] font-bold uppercase leading-4 text-surface sm:text-xs">
        Complimentary shipping on orders over ₹999 · Receive two botanical
        barrier samples with every ritual
      </p>

      <header className="sticky top-0 z-40 border-b border-outline-variant bg-surface">
        <div className="grid h-16 grid-cols-[1fr_auto_1fr] items-center px-3 lg:h-20 lg:px-6">
          <div>
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-expanded={isOpen}
              className={`${iconButton} lg:hidden`}
            >
              <Menu className="size-5" />
            </button>

            <nav aria-label="Main" className="hidden gap-6 lg:flex">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-bold transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <Link
            href="/"
            className="font-display text-xl uppercase tracking-[0.12em] lg:text-2xl"
          >
            Sephora
          </Link>

          <div className="flex items-center justify-end gap-1 lg:gap-3">
            <Link href="/search" aria-label="Search" className={iconButton}>
              <Search className="size-5" />
            </Link>
            <Link
              href="/account"
              aria-label="Account"
              className={`${iconButton} max-lg:hidden`}
            >
              <User className="size-5" />
            </Link>
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className={`${iconButton} max-lg:hidden`}
            >
              <Heart className="size-5" />
            </Link>
            <Link
              href="/cart"
              aria-label={`Bag, ${cartCount} items`}
              className={iconButton}
            >
              <ShoppingBag className="size-5" />
              {cartCount > 0 && (
                <span className="absolute right-0 top-0 grid size-4.5 place-items-center rounded-full bg-primary text-[10px] font-bold text-surface">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      <MobileSidebar
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        links={NAV_LINKS}
      />
    </>
  );
}
