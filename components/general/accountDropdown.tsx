"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Modal } from "antd";
import { User, LogOut, X } from "lucide-react";

const ACCOUNT_LINKS = [
  { label: "My Account", href: "/account" },
  { label: "My Orders", href: "/my-orders" },
  { label: "Edit Profile", href: "/edit-profile" },
  { label: "Change Password", href: "/change-password" },
];

const iconButton =
  "relative grid size-10 place-items-center rounded-full text-text transition-colors hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-accent";

interface AccountDropdownProps {
  onLogout?: () => void;
}

export default function AccountDropdown({ onLogout }: AccountDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  const accountRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        accountRef.current &&
        !accountRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleLogout = () => {
    setIsLogoutModalOpen(false);
    setIsOpen(false);
    onLogout?.();
  };

  return (
    <>
      <div ref={accountRef} className="relative">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="User account"
          aria-expanded={isOpen}
          aria-haspopup="menu"
          className={`${iconButton} ${
            isOpen || isActive("/account")
              ? "bg-surface-container text-primary"
              : ""
          }`}
        >
          <User className="size-5" />
        </button>
        <div
          className={`absolute right-0 top-full z-50 mt-3 w-52 border border-outline-variant bg-surface shadow-lg transition-all duration-200 ${
            isOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-1 opacity-0"
          }`}
          role="menu"
          aria-hidden={!isOpen}
          inert={!isOpen}
        >
          <div className="border-t border-outline-variant">
            {ACCOUNT_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                role="menuitem"
                tabIndex={isOpen ? 0 : -1}
                onClick={() => setIsOpen(false)}
                className={`flex items-center justify-between px-4 py-2.5 text-xs transition-colors ${
                  isActive(link.href)
                    ? "bg-surface-container font-semibold text-primary"
                    : "text-text hover:bg-surface-container hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="border-t border-outline-variant">
            <button
              type="button"
              role="menuitem"
              tabIndex={isOpen ? 0 : -1}
              onClick={() => {
                setIsOpen(false);
                setIsLogoutModalOpen(true);
              }}
              className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-xs font-bold text-primary transition-colors hover:bg-surface-container"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
      <Modal
        open={isLogoutModalOpen}
        onCancel={() => setIsLogoutModalOpen(false)}
        footer={null}
        centered
        width={400}
        closable={false}
        destroyOnHidden
        styles={{
          body: {
            padding: 0,
            background: "#FFF9F2",
          },
          container: {
            padding: 0,
            borderRadius: 0,
            overflow: "hidden",
            background: "#FFF9F2",
          },
        }}
      >
        <div className="relative p-6 sm:p-8">
          <button
            type="button"
            onClick={() => setIsLogoutModalOpen(false)}
            aria-label="Close modal"
            className="absolute right-5 top-5 grid size-8 place-items-center text-secondary transition-colors hover:bg-[#f1eae1] hover:text-text"
          >
            <X size={17} strokeWidth={1.5} />
          </button>
          <div className="pb-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
              Account
            </span>

            <h2 className="mt-3 font-display text-2xl font-normal text-text">
              Sign out?
            </h2>

            <p className="mt-2 text-xs leading-5 text-secondary">
              Are you sure you want to sign out of your account? You can always
              sign back in whenever you like.
            </p>
          </div>
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={() => setIsLogoutModalOpen(false)}
              className="flex-1 border border-outline-variant bg-transparent px-4 py-3 text-[11px] font-semibold text-text transition-colors hover:bg-white"
            >
              Stay Logged In
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="flex flex-1 items-center justify-center gap-2 bg-primary px-4 py-3 text-[11px] font-semibold text-white transition-colors hover:bg-primary-container"
            >
              <LogOut size={13} strokeWidth={1.7} />
              Logout
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}
