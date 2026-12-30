"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";

import MobileSidebar from "./mobileSidebar";
import ProductSearchModal from "../landingPage/productSearchModal";
import { useCartStore } from "@/store/useCartStore";

const NAV_LINKS = [
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/collections" },
  { label: "Categories", href: "/categories" },
  { label: "Journal", href: "/journal" },
  { label: "About", href: "/about" },
];

const iconButton =
  "relative grid size-10 place-items-center rounded-full text-text transition-colors hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-accent";

const loginButton =
  "flex h-8 items-center justify-center border border-outline-variant px-3 text-xs font-semibold text-text transition-colors hover:border-primary hover:bg-surface-container hover:text-primary sm:ml-2";

  export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // TODO: replace with your real auth state
  const isLoggedIn = false;

  const pathname = usePathname();
  const cartCount = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0),
  );

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <p className="bg-primary px-4 py-2 text-center text-[11px] font-bold uppercase leading-4 text-surface sm:text-xs">
        Free shipping on orders above ₹1,000 · Complimentary freebies on orders
        above ₹2,000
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
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`text-sm font-bold transition-colors ${
                    isActive(link.href)
                      ? "text-primary"
                      : "text-text hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <Link
            href="/"
            className="font-display text-xl uppercase tracking-[0.12em] text-text lg:text-2xl"
          >
            Rhode
          </Link>

          <div className="flex items-center justify-end gap-1 lg:gap-3">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search products"
              aria-haspopup="dialog"
              className={iconButton}
            >
              <Search className="size-5" />
            </button>

            {isLoggedIn && (
              <Link
                href="/account"
                aria-label="Account"
                aria-current={isActive("/account") ? "page" : undefined}
                className={`${iconButton} max-lg:hidden ${
                  isActive("/account")
                    ? "bg-surface-container text-primary"
                    : ""
                }`}
              >
                <User className="size-5" />
              </Link>
            )}

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              aria-current={isActive("/wishlist") ? "page" : undefined}
              className={`${iconButton} max-lg:hidden ${
                isActive("/wishlist") ? "bg-surface-container text-primary" : ""
              }`}
            >
              <Heart className="size-5" />
            </Link>

            <Link
              href="/cart"
              aria-label={`Bag, ${cartCount} items`}
              aria-current={isActive("/cart") ? "page" : undefined}
              className={`${iconButton} ${
                isActive("/cart") ? "bg-surface-container text-primary" : ""
              }`}
            >
              <ShoppingBag className="size-5" />

              {cartCount > 0 && (
                <span className="absolute right-0 top-0 grid size-4.5 place-items-center rounded-full bg-primary text-[10px] font-bold text-surface">
                  {cartCount}
                </span>
              )}
            </Link>

            {!isLoggedIn && (
              <Link href="/login" aria-label="Sign in" className={loginButton}>
                <User className="size-5 sm:hidden" />
                <span className="hidden sm:inline">Login</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      <MobileSidebar
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        links={NAV_LINKS}
      />

      <ProductSearchModal
        open={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
}
