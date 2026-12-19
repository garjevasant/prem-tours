import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG, buildWhatsAppUrl } from "../data/siteConfig";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Our Fleet", href: "#fleet" },
  { label: "Services", href: "#services" },
  { label: "Packages", href: "#packages" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const whatsappHref = buildWhatsAppUrl(
    "Hello Prem Tours & Travels, I would like to enquire about booking a vehicle."
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl shadow-luxury border-b border-[#103B2F]/10 py-2.5"
          : "bg-[#F7F5EF]/90 backdrop-blur-md border-b border-[#103B2F]/10 py-3.5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="Prem Tours & Travels Home"
        >
          <img
            src="./images/logo.webp"
            alt="Prem Tours & Travels logo"
            className="h-12 w-12 rounded-full border-2 border-[#D5AD62]/70 object-cover shadow-md transition-transform duration-300 group-hover:scale-105"
          />
          <div className="leading-tight">
            <span className="block font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#103B2F]">
              {SITE_CONFIG.brandName}
            </span>
            <span className="block text-[11px] sm:text-xs font-semibold tracking-wide text-[#103B2F]/70">
              {SITE_CONFIG.tagline}
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 rounded-full border border-[#103B2F]/10 bg-white/80 p-1.5 shadow-sm"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-[#103B2F]/80 transition-colors hover:bg-[#103B2F] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#103B2F] px-5 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#20C997] hover:text-[#103B2F]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Book on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#103B2F]/15 bg-white text-[#103B2F] shadow-sm lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-4 top-20 z-50 rounded-3xl border border-[#103B2F]/15 bg-white p-5 shadow-2xl lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl px-4 py-3 text-base font-semibold text-[#103B2F] transition-colors hover:bg-[#F7F5EF]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#103B2F] px-5 py-3.5 text-sm font-bold text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Book on WhatsApp</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
