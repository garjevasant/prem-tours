import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "../data/siteConfig";

export default function FloatingWhatsApp() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#103B2F]/15 bg-white text-[#103B2F] shadow-lg transition-transform hover:-translate-y-0.5"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      <a
        href={`tel:${SITE_CONFIG.primaryPhone}`}
        aria-label="Call Prem Tours & Travels"
        className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#103B2F]/15 bg-white text-[#103B2F] shadow-xl transition-transform hover:scale-105"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
      </a>

      <a
        href={buildWhatsAppUrl(
          "Hello Prem Tours & Travels, I would like to enquire about a cab booking."
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#20C997] text-[#103B2F] shadow-2xl transition-transform hover:scale-105"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
    </div>
  );
}
