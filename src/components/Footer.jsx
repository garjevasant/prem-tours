import { Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "../data/siteConfig";
import { SERVICES } from "../data/fleetData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#103B2F] text-[#F7F5EF]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="./images/logo.webp"
                alt="Prem Tours & Travels logo"
                className="h-12 w-12 rounded-full border-2 border-[#D5AD62]/70 object-cover"
              />
              <div>
                <h3 className="font-display text-lg font-extrabold text-white">
                  {SITE_CONFIG.brandName}
                </h3>
                <p className="text-xs text-[#D5AD62]">{SITE_CONFIG.tagline}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#F7F5EF]/75">
              Chauffeur-driven sedans, SUVs, Innova Crystas, 17-seater
              travellers, and luxury cars for Pune city, airport transfers, and
              Maharashtra tours.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {SITE_CONFIG.socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-white/90 transition-colors hover:border-[#20C997] hover:text-[#20C997]"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#D5AD62]">
              Quick Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F5EF]/80">
              <li>
                <a href="#home" className="hover:text-[#20C997]">
                  Home
                </a>
              </li>
              <li>
                <a href="#fleet" className="hover:text-[#20C997]">
                  Our Fleet
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#20C997]">
                  Services
                </a>
              </li>
              <li>
                <a href="#packages" className="hover:text-[#20C997]">
                  Packages
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#20C997]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#20C997]">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#D5AD62]">
              Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F5EF]/80">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="hover:text-[#20C997]">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#D5AD62]">
              Contact Details
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-[#F7F5EF]/80">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#20C997]" aria-hidden="true" />
                <div>
                  <a
                    href={`tel:${SITE_CONFIG.primaryPhone}`}
                    className="block hover:text-[#20C997]"
                  >
                    {SITE_CONFIG.primaryPhoneDisplay}
                  </a>
                  <a
                    href={`tel:${SITE_CONFIG.secondaryPhone}`}
                    className="block hover:text-[#20C997]"
                  >
                    {SITE_CONFIG.secondaryPhoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#20C997]" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="break-all hover:text-[#20C997]"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#20C997]" aria-hidden="true" />
                <span>{SITE_CONFIG.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#F7F5EF]/65 sm:flex-row sm:items-center">
          <p>
            © {year} {SITE_CONFIG.brandName} · {SITE_CONFIG.location}. All
            rights reserved.
          </p>
          <p>
            Proprietor: {SITE_CONFIG.proprietor} · {SITE_CONFIG.udyamNumber}
          </p>
        </div>
      </div>
    </footer>
  );
}
