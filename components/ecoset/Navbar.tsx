'use client';

import Link from 'next/link';
import { Heart, Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { navLinks } from '@/lib/ecoset-data';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-4 md:px-6">
      <nav
        aria-label="Main navigation"
        className="layered-shadow mx-auto h-[68px] max-w-7xl rounded-3xl border border-[rgba(255,255,255,0.32)] bg-[rgba(255,255,255,0.4)] px-5 backdrop-blur-md animate-nav-enter"
      >
        <div className="relative flex h-full items-center justify-between">
          <div className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-[color:rgba(26,26,26,0.8)] transition-all duration-300 ease-out hover:text-brand-primary"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <Link
            href="/"
            aria-label="Inicio Ecoset"
            className="absolute left-1/2 -translate-x-1/2 font-serif text-xl text-brand-primary"
          >
            ECOSET
          </Link>

          <div className="ml-auto hidden items-center gap-3 md:flex">
            <span className="rounded-full bg-[rgba(255,255,255,0.7)] px-3 py-1 text-xs tracking-wide text-brand-primary layered-shadow">
              ES
            </span>
            <Link
              aria-label="Favoritos guardados"
              href="/properties"
              className="rounded-full bg-[rgba(255,255,255,0.7)] p-2 layered-shadow transition-all duration-300 ease-out hover:scale-[1.02]"
            >
              <Heart className="h-4 w-4 text-brand-primary" />
            </Link>
            <Link
              aria-label="Contactar Ecoset"
              href="#contact"
              className="rounded-full bg-brand-primary p-2 text-white transition-all duration-300 ease-out hover:scale-[1.02]"
            >
              <Phone className="h-4 w-4" />
            </Link>
          </div>

          <button
            aria-label="Abrir menu movil"
            className="rounded-full bg-[rgba(255,255,255,0.7)] p-2 text-brand-primary md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <div
          className={`overflow-hidden transition-all duration-300 ease-out md:hidden ${
            mobileOpen ? 'max-h-64 py-4' : 'max-h-0'
          }`}
        >
          <div className="flex flex-col gap-3 rounded-3xl bg-[rgba(255,255,255,0.7)] p-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-[color:rgba(26,26,26,0.8)]"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
