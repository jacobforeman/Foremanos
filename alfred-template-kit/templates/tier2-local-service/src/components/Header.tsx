"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Logo } from "@/components/Logo";
import { navLinks, site, telLink } from "@/lib/site";

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <svg
      className="h-6 w-6 text-ink"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden
    >
      {open ? (
        <>
          <path d="M6 6l12 12" />
          <path d="M18 6L6 18" />
        </>
      ) : (
        <>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </>
      )}
    </svg>
  );
}

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  pathname: string;
};

function MobileMenu({ open, onClose, pathname }: MobileMenuProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[200] sm:hidden" role="presentation">
      <button
        type="button"
        className="absolute inset-0 bg-ink/50"
        aria-label="Close menu"
        onClick={onClose}
      />
      <nav
        id="mobile-nav"
        className="absolute right-0 top-0 flex h-full w-[min(100vw,20rem)] flex-col bg-cream shadow-2xl"
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-end border-b border-sand px-3 py-3">
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg hover:bg-sand"
            aria-label="Close menu"
            onClick={onClose}
          >
            <HamburgerIcon open />
          </button>
        </div>

        <ul className="flex-1 overflow-y-auto px-3 py-3">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className={`mb-1 block rounded-xl px-4 py-3.5 text-base font-medium transition-colors ${
                    active
                      ? "bg-sage/15 text-sage-dark"
                      : "text-ink hover:bg-sand"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="safe-area-bottom border-t border-sand p-4">
          <a
            href={telLink()}
            className="flex w-full items-center justify-center rounded-full bg-terracotta px-4 py-3.5 text-base font-semibold text-white shadow-md transition hover:bg-terracotta-dark"
          >
            Call {site.phoneDisplay}
          </a>
        </div>
      </nav>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-sand/80 bg-cream sm:bg-cream/98">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Logo variant="header" />

          <nav
            className="hidden items-center gap-1 sm:flex"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-sage/10 text-sage-dark"
                      : "text-ink hover:bg-sand hover:text-sage-dark"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={telLink()}
              className="hidden rounded-full bg-terracotta px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-terracotta-dark sm:inline-flex"
            >
              Call Now
            </a>
            <button
              type="button"
              className="relative z-[60] inline-flex h-11 w-11 items-center justify-center rounded-lg border border-sand bg-white text-ink shadow-sm transition hover:bg-sand sm:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((prev) => !prev)}
            >
              <HamburgerIcon open={open} />
            </button>
          </div>
        </div>
      </header>

      {mounted &&
        createPortal(
          <MobileMenu open={open} onClose={close} pathname={pathname} />,
          document.body
        )}
    </>
  );
}
