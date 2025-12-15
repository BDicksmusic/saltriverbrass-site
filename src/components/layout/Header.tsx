"use client";

import Link from "next/link";
import { useState } from "react";
import MobileNav from "./MobileNav";

const navItems = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Mission & History", href: "/about" },
      { label: "Music Director", href: "/band/director" },
      { label: "Band Members", href: "/band/members" },
      { label: "Salt River Five", href: "/band/salt-river-five" },
      { label: "Board", href: "/board" },
      { label: "Media & Press", href: "/media" },
    ],
  },
  {
    label: "Concerts",
    href: "/concerts",
    children: [
      { label: "Season Concerts", href: "/concerts" },
      { label: "Attending", href: "/concerts/attending" },
    ],
  },
  { label: "Youth Band", href: "/youth-band" },
  {
    label: "Support",
    href: "/support/donate",
    children: [
      { label: "Donate", href: "/support/donate" },
      { label: "Volunteer", href: "/support/volunteer" },
      { label: "Subscribe", href: "/support/subscribe" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <header className="bg-primary text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <span className="text-2xl font-bold tracking-wide">
              SALT RIVER BRASS
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="px-4 py-2 text-sm font-medium hover:text-accent transition-colors"
                >
                  {item.label}
                </Link>
                {item.children && activeDropdown === item.label && (
                  <div className="absolute top-full left-0 bg-white text-foreground shadow-lg rounded-md py-2 min-w-48">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2 text-sm hover:bg-gray-100 hover:text-cta transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA Button */}
          <Link
            href="/concerts"
            className="hidden lg:block bg-accent text-primary px-6 py-2 rounded font-semibold hover:bg-yellow-500 transition-colors"
          >
            Get Tickets
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <MobileNav
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navItems={navItems}
      />
    </header>
  );
}

