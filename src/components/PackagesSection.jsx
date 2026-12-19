import { Car, Clock, MapPin, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { TRAVEL_PACKAGES } from "../data/fleetData";
import { buildWhatsAppUrl } from "../data/siteConfig";

export default function PackagesSection() {
  return (
    <section id="packages" className="bg-[#F7F5EF] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 text-center sm:text-left lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center justify-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#D5AD62] sm:justify-start">
              <span className="h-px w-6 bg-[#D5AD62]" />
              Travel Packages
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#103B2F] sm:text-4xl lg:text-5xl">
              Popular Maharashtra Routes
            </h2>
          </div>
          <p className="mx-auto max-w-lg text-base text-[#103B2F]/75 sm:mx-0">
            Customizable outstation itineraries from Pune. Share your dates and
            group size to receive a tailored vehicle quote.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRAVEL_PACKAGES.map((pkg, idx) => (
            <motion.article
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#103B2F]/10 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-luxury"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#103B2F]/80 via-transparent to-transparent" />
                <h3 className="absolute inset-x-4 bottom-3 font-display text-lg font-bold text-white">
                  {pkg.destination}
                </h3>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="space-y-2.5 text-xs text-[#103B2F]/80">
                  <div className="flex items-start gap-2">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#20C997]" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold text-[#103B2F]">Duration:</strong>{" "}
                      {pkg.duration}
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Car className="mt-0.5 h-4 w-4 shrink-0 text-[#D5AD62]" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold text-[#103B2F]">Vehicles:</strong>{" "}
                      {pkg.vehicles}
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#20C997]" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold text-[#103B2F]">Route:</strong>{" "}
                      {pkg.route}
                    </span>
                  </div>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Hello Prem Tours & Travels, I would like to enquire about the ${pkg.destination} package (${pkg.duration}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#103B2F] px-4 py-3 text-xs font-extrabold text-white transition-all hover:bg-[#20C997] hover:text-[#103B2F]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
