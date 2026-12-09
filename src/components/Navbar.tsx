import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { COMPANY_INFO, PRODUCTS, SERVICES } from '../data/baponData';

const COMPANY_LINKS = [
  { to: '/about', label: 'About' },
  { to: '/our-partners', label: 'Our Partners' },
  { to: '/our-customers', label: 'Success Stories' },
  { to: '/careers', label: 'Careers' },
  { to: '/our-frameworks', label: 'Our Frameworks' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'services' | 'company' | 'products' | null>(null);
  const location = useLocation();

  const linkClass = (active: boolean) =>
    `flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      active ? 'text-blue-600' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
          <img
            src={COMPANY_INFO.logoUrl}
            alt={COMPANY_INFO.brandName}
            className="h-9 w-9 rounded-lg object-contain"
          />
          <span className="font-display text-base font-bold tracking-tight text-slate-900">
            BAPON <span className="font-medium text-blue-600">Technologies</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          <Link to="/" className={linkClass(location.pathname === '/')}>
            Home
          </Link>

          {/* Services */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('services')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link to="/services" className={linkClass(location.pathname.startsWith('/services'))}>
              Services
              <ChevronDown className="h-3.5 w-3.5 opacity-70" />
            </Link>
            {openMenu === 'services' && (
              <div className="absolute left-0 top-full w-64 pt-1.5">
                <div className="rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
                  {SERVICES.map((svc) => (
                    <Link
                      key={svc.slug}
                      to={`/services/${svc.slug}`}
                      onClick={() => setOpenMenu(null)}
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600"
                    >
                      {svc.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link to="/expertise" className={linkClass(location.pathname === '/expertise')}>
            Expertise
          </Link>

          {/* Company */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('company')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              className={linkClass(
                ['/about', '/our-partners', '/our-customers', '/careers', '/our-frameworks'].includes(
                  location.pathname,
                ),
              )}
            >
              Company
              <ChevronDown className="h-3.5 w-3.5 opacity-70" />
            </button>
            {openMenu === 'company' && (
              <div className="absolute left-0 top-full w-56 pt-1.5">
                <div className="rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
                  {COMPANY_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpenMenu(null)}
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Products */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('products')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link to="/products" className={linkClass(location.pathname.startsWith('/products'))}>
              Products
              <ChevronDown className="h-3.5 w-3.5 opacity-70" />
            </Link>
            {openMenu === 'products' && (
              <div className="absolute left-0 top-full w-64 pt-1.5">
                <div className="rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
                  {PRODUCTS.map((p) => (
                    <Link
                      key={p.slug}
                      to={`/products/${p.slug}`}
                      onClick={() => setOpenMenu(null)}
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600"
                    >
                      {p.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link to="/events" className={linkClass(location.pathname === '/events')}>
            Events
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden rounded-full bg-slate-900 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-600 sm:inline-flex"
          >
            Contact Us
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-lg border border-slate-200 p-2 text-slate-700 lg:hidden"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col space-y-1">
            {[
              { to: '/', label: 'Home' },
              { to: '/services', label: 'Services' },
              { to: '/expertise', label: 'Expertise' },
              { to: '/products', label: 'Products' },
              { to: '/about', label: 'About' },
              { to: '/our-partners', label: 'Our Partners' },
              { to: '/our-customers', label: 'Success Stories' },
              { to: '/our-frameworks', label: 'Our Frameworks' },
              { to: '/careers', label: 'Careers' },
              { to: '/events', label: 'Events' },
              { to: '/contact', label: 'Contact' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
