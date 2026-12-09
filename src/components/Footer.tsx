import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, POLICIES, PRODUCTS, SERVICES } from '../data/baponData';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-600">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <img
                src={COMPANY_INFO.logoUrl}
                alt={COMPANY_INFO.brandName}
                className="h-9 w-9 rounded-lg object-contain"
              />
              <div>
                <div className="font-display text-base font-bold text-slate-900">
                  {COMPANY_INFO.brandName}
                </div>
                <div className="text-xs text-slate-500">{COMPANY_INFO.legalName}</div>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              Empowering businesses with intelligent automation, digital integration, data
              intelligence, and cloud transformation.
            </p>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-slate-900">
              Services
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link to={`/services/${svc.slug}`} className="hover:text-blue-600">
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-slate-900">
              Products & Company
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              {PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <Link to={`/products/${p.slug}`} className="hover:text-blue-600">
                    {p.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/our-frameworks" className="hover:text-blue-600">
                  Our Frameworks
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-blue-600">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-slate-900">
              Contact
            </h4>
            <div className="mt-3 space-y-2.5 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                <span className="text-xs leading-relaxed">{COMPANY_INFO.ukOffice.address}</span>
              </div>
              <a
                href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 hover:text-blue-600"
              >
                <Phone className="h-4 w-4 shrink-0 text-blue-600" />
                <span>{COMPANY_INFO.phone}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2 hover:text-blue-600"
              >
                <Mail className="h-4 w-4 shrink-0 text-blue-600" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 md:flex-row md:items-center">
          <div>
            Copyright © {new Date().getFullYear()} {COMPANY_INFO.legalName} Registered in England
            No. {COMPANY_INFO.companyNumber}, VAT No. {COMPANY_INFO.vatNumber}.
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {POLICIES.map((pol) => (
              <Link key={pol.slug} to={`/policies/${pol.slug}`} className="hover:text-blue-600">
                {pol.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
