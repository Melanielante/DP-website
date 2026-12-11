"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { headerCta, mainNav, partnerCta, type NavItem } from "@/lib/site";
import { ArrowRightIcon, ArrowUpRightIcon, ChevronDownIcon, CloseIcon, HeartIcon, MenuIcon } from "@/components/ui/Icons";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  // Cream at the top, white with a soft shadow once scrolled (design).
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
    setOpenMenu(null);
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Escape closes everything; clicking outside closes dropdowns.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setOpenMenu(null);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  const solid = scrolled || mobileOpen;

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-200 ${
          solid ? "bg-white shadow-[0_2px_20px_rgb(23_60_48/0.07)]" : "bg-cream"
        }`}
      >
        <div className="container-site flex min-h-[69px] items-center justify-between gap-4 py-0.5 lg:min-h-[88px]">
          <Link href="/" className="shrink-0" aria-label="Desert Pasture — home">
            <Image src="/brand/logo.png" alt="Desert Pasture" width={412} height={234} preload className="h-[62px] w-auto lg:h-[82px]" />
          </Link>

          {/* Desktop navigation */}
          <nav ref={navRef} aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-[clamp(15px,2vw,29px)]">
              {mainNav.map((item) =>
                item.children ? (
                  <Dropdown
                    key={item.href}
                    item={item}
                    pathname={pathname}
                    open={openMenu === item.href}
                    onOpen={() => setOpenMenu(item.href)}
                    onClose={() => setOpenMenu((cur) => (cur === item.href ? null : cur))}
                    onToggle={() => setOpenMenu((cur) => (cur === item.href ? null : item.href))}
                  />
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(pathname, item.href) ? "page" : undefined}
                      className={`nav-underline flex min-h-11 items-center text-sm font-bold whitespace-nowrap ${
                        isActive(pathname, item.href) ? "is-active text-teal" : "text-ink hover:text-teal"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link href={partnerCta.href} className="btn-outline hidden xl:inline-flex">
              {partnerCta.label}
              <ArrowUpRightIcon className="size-[18px]" />
            </Link>
            <Link
              href={headerCta.href}
              aria-current={pathname === headerCta.href ? "page" : undefined}
              className="btn-primary animate-pulse-ring"
            >
              <HeartIcon className="size-4" />
              {headerCta.label}
            </Link>
            <button
              type="button"
              className="grid size-12 place-items-center rounded-full border border-teal/40 text-teal lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation (outside <header> so it can be fixed full-height) */}
      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="animate-enter fixed inset-x-0 top-[69px] bottom-0 z-40 overflow-y-auto bg-white shadow-[0_12px_20px_rgb(23_60_48/0.09)] lg:hidden"
        >
          <ul className="container-site divide-y divide-line py-3">
            {mainNav.map((item) => (
              <li key={item.href} className="py-1">
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`flex min-h-14 items-center font-display text-xl font-extrabold tracking-tight ${
                    isActive(pathname, item.href) ? "text-teal" : "text-teal-dark"
                  }`}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="mb-2 space-y-0.5 border-l-2 border-teal/20 pl-4">
                    {item.children
                      .filter((c) => c.href !== item.href)
                      .map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            aria-current={pathname === c.href ? "page" : undefined}
                            className={`flex min-h-11 items-center ${pathname === c.href ? "font-bold text-teal" : "text-ink-soft"}`}
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="container-site grid gap-3 pb-10">
            <Link href={headerCta.href} className="btn-primary w-full">
              <HeartIcon className="size-4" /> {headerCta.label}
            </Link>
            <Link href={partnerCta.href} className="btn-outline w-full">
              {partnerCta.label} <ArrowUpRightIcon className="size-[18px]" />
            </Link>
          </div>
        </nav>
      )}
    </>
  );
}

/** Hover/focus/click dropdown for menu items with children. */
function Dropdown({
  item,
  pathname,
  open,
  onOpen,
  onClose,
  onToggle,
}: {
  item: NavItem;
  pathname: string;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  onToggle: () => void;
}) {
  const active = isActive(pathname, item.href);
  const id = `menu-${item.href.replace(/\W+/g, "") || "home"}`;
  return (
    <li className="relative" onMouseEnter={onOpen} onMouseLeave={onClose}>
      <div className="flex items-center">
        {/* The label itself still links to the section's overview page */}
        <Link
          href={item.href}
          // "page" on the exact page; "true" tells screen readers this is the current section
          aria-current={pathname === item.href ? "page" : active ? "true" : undefined}
          className={`nav-underline flex min-h-11 items-center text-sm font-bold whitespace-nowrap ${
            active ? "is-active text-teal" : "text-ink hover:text-teal"
          }`}
        >
          {item.label}
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          aria-label={`${open ? "Hide" : "Show"} ${item.label} pages`}
          onClick={onToggle}
          className="ml-0.5 grid size-7 place-items-center rounded-full text-ink hover:text-teal"
        >
          <ChevronDownIcon className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
        </button>
      </div>

      {/* pt-3 bridges the gap so the panel doesn't close while the pointer moves onto it */}
      <div
        id={id}
        hidden={!open}
        className="absolute top-full left-1/2 z-50 w-[22rem] -translate-x-1/2 pt-3"
      >
        <div className="animate-enter rounded-[20px] border border-teal-dark/10 bg-white p-2 shadow-float-lg [animation-duration:250ms]">
          <ul>
            {item.children!.map((c) => (
              <li key={c.href}>
                <Link
                  href={c.href}
                  aria-current={pathname === c.href ? "page" : undefined}
                  className={`block rounded-[14px] px-4 py-3 transition-colors hover:bg-sage ${pathname === c.href ? "bg-sage" : ""}`}
                >
                  <span className="block font-display font-extrabold tracking-[-0.02em] text-teal-dark">{c.label}</span>
                  {c.description && <span className="mt-0.5 block text-sm leading-snug text-ink-soft">{c.description}</span>}
                </Link>
              </li>
            ))}
          </ul>
          {item.children!.every((c) => c.href !== item.href) && (
            <Link
              href={item.href}
              className="group mt-1 flex items-center gap-2 border-t border-line px-4 pt-3 pb-2 text-sm font-extrabold text-orange-deep hover:text-teal"
            >
              View all {item.label.toLowerCase().replace("our ", "")}
              <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </div>
      </div>
    </li>
  );
}
