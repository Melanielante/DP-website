"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { headerCta, mainNav, type NavItem } from "@/lib/site";
import { ArrowRightIcon, ChevronDownIcon, CloseIcon, HeartIcon, MenuIcon } from "@/components/ui/Icons";

function isActive(pathname: string, href: string) {
  const path = href.split("#")[0];
  return path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  // Shadow + compact header once the page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
    setOpenDropdown(null);
  }

  // Lock page scroll behind the mobile menu.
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
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenDropdown(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  return (
    <>
    <header
      className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-[box-shadow,border-color] ${
        scrolled ? "border-line shadow-sm" : "border-transparent"
      }`}
    >
      <div
        className={`container-site flex items-center justify-between gap-6 transition-[height] duration-200 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        <Link href="/" className="shrink-0" aria-label="Desert Pasture — home">
          <Image
            src="/brand/logo.png"
            alt="Desert Pasture"
            width={412}
            height={234}
            preload
            className={`w-auto transition-[height] duration-200 ${scrolled ? "h-12" : "h-16"}`}
          />
        </Link>

        {/* Desktop navigation */}
        <nav ref={navRef} aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) =>
              item.children ? (
                <DesktopDropdown
                  key={item.href}
                  item={item}
                  active={isActive(pathname, item.href)}
                  open={openDropdown === item.href}
                  onToggle={() => setOpenDropdown((cur) => (cur === item.href ? null : item.href))}
                  onOpen={() => setOpenDropdown(item.href)}
                  onClose={() => setOpenDropdown(null)}
                  pathname={pathname}
                />
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className={`nav-underline block rounded-pill px-4 py-2 font-bold hover:text-teal ${
                      isActive(pathname, item.href) ? "is-active text-teal" : "text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={headerCta.href}
            aria-current={pathname === headerCta.href ? "page" : undefined}
            className="btn-primary animate-pulse-ring px-4 py-2.5 sm:px-6"
          >
            <HeartIcon className="size-4" />
            {headerCta.label}
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-pill text-teal hover:bg-teal-tint lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>

      {/* Mobile navigation — rendered outside <header>: its backdrop-blur would
          otherwise become the containing block and clip this fixed panel. */}
      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className={`fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-white lg:hidden ${scrolled ? "top-16" : "top-20"}`}
        >
          <ul className="container-site divide-y divide-line py-4">
            {mainNav.map((item) => (
              <li key={item.href} className="py-3">
                {item.children ? (
                  <>
                    <Link href={item.href} className="block py-2 text-xl font-bold text-teal">
                      {item.label}
                    </Link>
                    <ul className="mt-1 space-y-1 border-l-2 border-teal-tint pl-4">
                      {item.children.map((child) => (
                        <li key={child.href + child.label}>
                          <Link
                            href={child.href}
                            aria-current={pathname === child.href ? "page" : undefined}
                            className={`block py-2 ${pathname === child.href ? "font-bold text-teal" : "text-ink-soft"}`}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className="block py-2 text-xl font-bold text-teal"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="container-site grid gap-3 pb-10">
            <Link href={headerCta.href} className="btn-primary w-full">
              <HeartIcon className="size-4" />
              {headerCta.label}
            </Link>
            <Link href="/get-involved#partner" className="btn-outline w-full">
              Partner With Us
            </Link>
          </div>
        </nav>
      )}
    </>
  );
}

function DesktopDropdown({
  item,
  active,
  open,
  onToggle,
  onOpen,
  onClose,
  pathname,
}: {
  item: NavItem;
  active: boolean;
  open: boolean;
  onToggle: () => void;
  onOpen: () => void;
  onClose: () => void;
  pathname: string;
}) {
  const menuId = `menu-${item.label.toLowerCase().replace(/\W+/g, "-")}`;
  return (
    <li className="relative" onMouseEnter={onOpen} onMouseLeave={onClose}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={onToggle}
        className={`nav-underline flex items-center gap-1 rounded-pill px-4 py-2 font-bold hover:text-teal ${
          active ? "is-active text-teal" : "text-ink"
        } ${open ? "is-open" : ""}`}
      >
        {item.label}
        <ChevronDownIcon className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {/* pt-3 bridges the gap so the menu doesn't close while the pointer moves down */}
      <div id={menuId} hidden={!open} className="absolute top-full left-1/2 w-80 -translate-x-1/2 pt-3">
        <div className="rounded-card border border-line bg-white p-2 shadow-lg">
          <ul>
            {item.children!.map((child) => (
              <li key={child.href + child.label}>
                <Link
                  href={child.href}
                  aria-current={pathname === child.href ? "page" : undefined}
                  className="block rounded-xl px-4 py-3 hover:bg-teal-tint"
                >
                  <span className="block font-bold text-teal">{child.label}</span>
                  {child.description && (
                    <span className="mt-0.5 block text-sm leading-snug text-ink-soft">{child.description}</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
          {item.href !== item.children![0].href && (
            <Link
              href={item.href}
              className="mt-1 flex items-center gap-2 border-t border-line px-4 pt-3 pb-2 text-sm font-bold text-orange-deep hover:text-teal"
            >
              View all <ArrowRightIcon className="size-4" />
            </Link>
          )}
        </div>
      </div>
    </li>
  );
}
