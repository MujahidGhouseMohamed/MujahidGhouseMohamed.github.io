import React, { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#research', label: 'Research' },
  { href: '#contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Top Blur Header Mask from Red Noir reference */}
      <div className="gradient-blur" aria-hidden="true" />

      <header className="fixed left-0 top-0 z-50 w-full px-4 pt-5">
        <nav
          className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-white/10 bg-black/65 px-5 py-2.5 shadow-2xl backdrop-blur-xl sm:px-6"
          aria-label="Primary Navigation"
        >
          <a href="#top" className="flex items-center gap-2.5">
            <div className="h-4 w-4 rotate-45 rounded-[2px] bg-[#ef233c]" />
            <span className="font-manrope text-base font-bold tracking-tight text-white sm:text-lg">
              Mujahid<span className="hidden text-zinc-400 sm:inline"> G.M.</span>
            </span>
          </a>

          <ul className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm font-medium text-zinc-400 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvFileName}
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-white/5 px-5 py-2 transition-transform active:scale-95"
            >
              <span className="absolute inset-0 rounded-full border border-white/10" />
              <span className="absolute inset-[-100%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,transparent_75%,#ef233c_100%)] opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="absolute inset-[1px] rounded-full bg-black" />
              <span className="relative z-10 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white">
                <span>Download CV</span>
                <ArrowRight
                  className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-[#ef233c] hover:text-white md:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {mobileOpen && (
          <div
            id="mobile-nav"
            className="mx-auto mt-3 max-w-5xl rounded-2xl border border-white/10 bg-black/95 p-4 backdrop-blur-xl md:hidden"
          >
            <ul className="divide-y divide-white/10">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-3 text-sm font-medium text-zinc-300 transition hover:text-[#ef233c]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>
    </>
  );
};
