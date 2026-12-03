"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const GUIDED_TRIPS = [
  { name: "Kootenai River", href: "/kootenai" },
  { name: "Payette Lake", href: "/payette-lake" },
  { name: "Central Idaho", href: "/central-idaho" },
  { name: "Snake River", href: "/snake-river" },
  { name: "Main Salmon River", href: "/upper-main-salmon" },
  { name: "Upper Salmon River", href: "/upper-salmon-river" },
  { name: "All Areas", href: "/all-areas" },
];

const REPORTS = [
  { name: "Kootenai River", href: "/kootenai-river-report" },
  { name: "Salmon River", href: "/salmon-river-report" },
  { name: "Payette Lake", href: "/payette-lake-report" },
];

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [guidedOpen, setGuidedOpen] = useState(false);
  const [reportsOpen, setReportsOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-colors"
      style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/images/logo/tlrog-logo.png" alt="The Last Resort" width={32} height={32} className="invert" />
          <span className="text-white text-lg tracking-wider" style={{ fontFamily: "var(--font-display)" }}>The Last Resort</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8 text-sm text-white/80" style={{ fontFamily: "var(--font-body)" }}>
          <Link href="/lodge" className="hover:text-white transition-colors">Lodge</Link>
          <Link href="/fly-shop" className="hover:text-white transition-colors">Fly Shop</Link>

          <div className="relative" onMouseEnter={() => setGuidedOpen(true)} onMouseLeave={() => setGuidedOpen(false)}>
            <Link href="/fly-fishing" className="hover:text-white transition-colors flex items-center gap-1">
              Guided Trips
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
            </Link>
            {guidedOpen && (
              <div className="absolute top-full left-0 pt-2">
                <div className="bg-black/90 backdrop-blur-sm rounded py-2 min-w-[200px]">
                  {GUIDED_TRIPS.map((t) => (
                    <Link key={t.href} href={t.href} className="block px-4 py-2 text-white/70 hover:text-white hover:bg-white/10 transition-colors text-sm">
                      {t.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link href="/aboutus" className="hover:text-white transition-colors">About Us</Link>

          <div className="relative" onMouseEnter={() => setReportsOpen(true)} onMouseLeave={() => setReportsOpen(false)}>
            <button className="hover:text-white transition-colors flex items-center gap-1">
              Reports
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            {reportsOpen && (
              <div className="absolute top-full right-0 pt-2">
                <div className="bg-black/90 backdrop-blur-sm rounded py-2 min-w-[200px]">
                  {REPORTS.map((r) => (
                    <Link key={r.href} href={r.href} className="block px-4 py-2 text-white/70 hover:text-white hover:bg-white/10 transition-colors text-sm">
                      {r.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/booknow"
            className="px-5 py-2 border border-white/40 text-white text-xs tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all"
          >
            Book Your Trip
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          {mobileOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-black/95 px-6 pb-6 space-y-3 text-white/80 text-sm" style={{ fontFamily: "var(--font-body)" }}>
          <Link href="/lodge" className="block py-2 hover:text-white" onClick={() => setMobileOpen(false)}>Lodge</Link>
          <Link href="/fly-shop" className="block py-2 hover:text-white" onClick={() => setMobileOpen(false)}>Fly Shop</Link>
          <div className="py-2 font-semibold text-white/60 text-xs uppercase tracking-wider">Guided Trips</div>
          {GUIDED_TRIPS.map((t) => (
            <Link key={t.href} href={t.href} className="block py-1.5 pl-4 hover:text-white" onClick={() => setMobileOpen(false)}>{t.name}</Link>
          ))}
          <Link href="/aboutus" className="block py-2 hover:text-white" onClick={() => setMobileOpen(false)}>About Us</Link>
          <div className="py-2 font-semibold text-white/60 text-xs uppercase tracking-wider">Reports</div>
          {REPORTS.map((r) => (
            <Link key={r.href} href={r.href} className="block py-1.5 pl-4 hover:text-white" onClick={() => setMobileOpen(false)}>{r.name}</Link>
          ))}
          <Link href="/booknow" className="block py-3 mt-4 text-center border border-white/40 text-white text-xs tracking-[0.2em] uppercase" onClick={() => setMobileOpen(false)}>
            Book Your Trip
          </Link>
        </div>
      )}
    </nav>
  );
}
