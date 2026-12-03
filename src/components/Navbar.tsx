import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { SchoolLogo } from './SchoolLogo';

const PRIMARY_NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Academics', to: '/academics' },
  { label: 'School Life', to: '/school-life' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Admissions', to: '/admissions' },
] as const;

const MOBILE_EXTRA_ITEMS = [
  { label: 'School Trips', to: '/trips' },
  { label: 'Events & Performances', to: '/events' },
  { label: 'Leadership & Staff', to: '/staff' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#142B45]/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 sm:px-8">
        {/* Zone 1: Brand Wordmark & Crest */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 text-[#142B45] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A15B] whitespace-nowrap shrink-0"
        >
          <SchoolLogo size="sm" variant="dark" />
          <span className="font-display text-lg font-semibold tracking-tight text-[#142B45] whitespace-nowrap shrink-0">
            Peponi Hills Academy
          </span>
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
          {PRIMARY_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#C6A15B] after:transition-transform after:duration-200 ${
                  isActive
                    ? 'text-[#142B45] font-semibold after:scale-x-100'
                    : 'text-[#142B45]/75 hover:text-[#142B45] after:scale-x-0 hover:after:scale-x-100'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden lg:inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#142B45] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#234D3D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] whitespace-nowrap shrink-0"
          >
            Contact
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-school-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#142B45]/15 text-[#142B45] transition-colors hover:border-[#C6A15B] hover:bg-[#F7F6F1] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-school-menu"
          aria-label="Mobile navigation"
          className="border-t border-[#142B45]/10 bg-white px-6 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {PRIMARY_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#142B45]/8 font-semibold text-[#142B45]'
                      : 'text-[#142B45]/80 hover:bg-[#F7F6F1] hover:text-[#142B45]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="my-2 border-t border-[#142B45]/10 pt-2">
              {MOBILE_EXTRA_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#142B45]/8 font-semibold text-[#142B45]'
                        : 'text-[#142B45]/75 hover:bg-[#F7F6F1] hover:text-[#142B45]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-[#142B45] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#234D3D]"
            >
              Contact Us
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
