
"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, User, X } from "lucide-react";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  links: { label: string; href: string }[];
};

export default function MobileSidebar({ isOpen, onClose, links }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = "hidden";
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }

    const desktop = window.matchMedia("(min-width: 64rem)");

    const handleResize = () => {
      if (desktop.matches && dialog.open) {
        dialog.close();
      }
    };

    desktop.addEventListener("change", handleResize);

    return () => {
      desktop.removeEventListener("change", handleResize);
      document.body.style.overflow = "";
      if (dialog.open) dialog.close();
    };
  }, [isOpen]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-label="Mobile navigation"
      className="m-0 h-dvh max-h-none w-[82%] max-w-90 -translate-x-full border-r border-outline-variant bg-surface text-text transition-[translate,display,overlay] transition-discrete duration-300 backdrop:bg-primary/40 open:translate-x-0 starting:open:-translate-x-full motion-reduce:transition-none"
    >
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="flex h-18 shrink-0 items-center justify-between border-b border-outline-variant/60 px-6">
          <Link
            href="/"
            onClick={onClose}
            className="font-display text-lg tracking-[0.12em]"
          >
            Rhode
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid size-9 place-items-center rounded-full transition-colors hover:bg-surface-container"
          >
            <X className="size-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Navigation */}
        <nav
          aria-label="Mobile"
          className="flex-1 overflow-y-auto px-6 py-4"
        >
          <div className="flex flex-col">
            {links.map((link) => {
              const isActive =
                pathname === link.href ||
                pathname.startsWith(`${link.href}/`);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  aria-current={isActive ? "page" : undefined}
                  className={`group flex items-center justify-between border-b border-outline-variant/50 py-4.25 text-[15px] font-medium tracking-[0.01em] transition-colors ${
                    isActive
                      ? "text-primary"
                      : "text-text hover:text-primary"
                  }`}
                >
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="shrink-0 border-t border-outline-variant/60 bg-surface-container/60 px-6 py-6">
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-outline">
            Your Account
          </p>

          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/account"
              onClick={onClose}
              className="flex items-center justify-center gap-2 border border-primary bg-primary px-3 py-3 text-xs font-semibold text-surface transition-colors hover:bg-primary-container"
            >
              <User className="size-3.5" strokeWidth={1.7} />
              Account
            </Link>

            <Link
              href="/wishlist"
              onClick={onClose}
              className="flex items-center justify-center gap-2 border border-outline-variant bg-surface px-3 py-3 text-xs font-semibold transition-colors hover:border-primary"
            >
              <Heart className="size-3.5" strokeWidth={1.7} />
              Wishlist
            </Link>
          </div>

          <p className="mt-6 text-center font-mono text-[9px] tracking-[0.12em] text-outline">
            A MORE CONSIDERED SKINCARE RITUAL
          </p>
        </div>
      </div>
    </dialog>
  );
}
