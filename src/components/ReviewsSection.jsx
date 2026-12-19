import { ExternalLink, MessageSquareHeart, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { SITE_CONFIG, buildWhatsAppUrl } from "../data/siteConfig";

export default function ReviewsSection() {
  return (
    <section id="reviews" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-[#103B2F]/12 bg-gradient-to-br from-[#F7F5EF] via-white to-[#eef3ef] p-8 sm:p-12 shadow-card"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#D5AD62]">
                <span className="h-px w-6 bg-[#D5AD62]" />
                Customer Reviews
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#103B2F] sm:text-4xl">
                Trusted by Travellers Across Pune &amp; Maharashtra
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#103B2F]/75">
                We believe in authentic feedback. Read verified reviews from our
                passengers directly on Google Maps or share your experience with
                our team after your trip.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={SITE_CONFIG.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#103B2F] px-6 py-3 text-sm font-bold text-white transition-all hover:bg-[#20C997] hover:text-[#103B2F]"
                >
                  <span>View Google Reviews</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={buildWhatsAppUrl(
                    "Hello Prem Tours & Travels, I'd like to share feedback about my recent journey."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#103B2F]/20 bg-white px-6 py-3 text-sm font-bold text-[#103B2F] transition-all hover:border-[#20C997]"
                >
                  <MessageSquareHeart className="h-4 w-4 text-[#20C997]" aria-hidden="true" />
                  <span>Share Your Feedback</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#103B2F]/10 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3 text-[#103B2F]">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#20C997]/15 text-[#103B2F]">
                    <ShieldCheck className="h-6 w-6 text-[#20C997]" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold">
                      Verified Client Feedback Only
                    </h3>
                    <p className="text-xs text-[#103B2F]/65">
                      Registered MSME · {SITE_CONFIG.udyamNumber}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#103B2F]/75">
                  Every journey is coordinated directly with our Pune office for
                  accountability, safety, and transparent service.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
