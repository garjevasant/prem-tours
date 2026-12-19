import { useState } from "react";
import { Briefcase, MessageCircle, Users, Wind } from "lucide-react";
import { motion } from "framer-motion";
import { FLEET_CATEGORIES, FLEET_VEHICLES } from "../data/fleetData";
import { buildWhatsAppUrl } from "../data/siteConfig";

export default function FleetSection({ onSelectVehicle }) {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered =
    activeCategory === "all"
      ? FLEET_VEHICLES
      : FLEET_VEHICLES.filter((v) => v.category === activeCategory);

  return (
    <section id="fleet" className="bg-[#F7F5EF] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 text-center sm:text-left lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center justify-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#D5AD62] sm:justify-start">
              <span className="h-px w-6 bg-[#D5AD62]" />
              Our Fleet
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#103B2F] sm:text-4xl lg:text-5xl">
              Curated Vehicles for Every Journey
            </h2>
          </div>
          <p className="mx-auto max-w-lg text-base text-[#103B2F]/75 sm:mx-0">
            From Pune city sedans and family Innova Crystas to 17-seater
            travellers and executive luxury cars — choose the ride that fits your
            group.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter fleet by vehicle category"
          className="mt-10 flex flex-wrap justify-center gap-2.5 sm:justify-start"
        >
          {FLEET_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all ${
                  active
                    ? "bg-[#103B2F] text-white shadow-md"
                    : "border border-[#103B2F]/15 bg-white text-[#103B2F]/80 hover:border-[#20C997] hover:text-[#103B2F]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Fleet Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((vehicle, index) => (
            <motion.article
              key={vehicle.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.25) }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#103B2F]/10 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-[#20C997]/40 hover:shadow-luxury"
            >
              <div className="relative flex h-48 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#F7F5EF] to-[#eef3ef] p-4">
                <img
                  src={vehicle.image}
                  alt={vehicle.alt}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#103B2F] shadow-sm">
                  {vehicle.categoryLabel}
                </span>
              </div>

              <div className="mt-5 flex flex-1 flex-col">
                <h3 className="font-display text-xl font-bold text-[#103B2F]">
                  {vehicle.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#103B2F]/70">
                  {vehicle.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F5EF] px-3 py-1.5 text-xs font-semibold text-[#103B2F]">
                    <Users className="h-3.5 w-3.5 text-[#20C997]" aria-hidden="true" />
                    {vehicle.passengers}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F5EF] px-3 py-1.5 text-xs font-semibold text-[#103B2F]">
                    <Briefcase className="h-3.5 w-3.5 text-[#D5AD62]" aria-hidden="true" />
                    {vehicle.luggage}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F5EF] px-3 py-1.5 text-xs font-semibold text-[#103B2F]">
                    <Wind className="h-3.5 w-3.5 text-[#20C997]" aria-hidden="true" />
                    {vehicle.ac}
                  </span>
                </div>

                <div className="mt-auto flex items-center justify-between gap-3 pt-5 border-t border-[#103B2F]/8 mt-5">
                  <a
                    href="#booking-form"
                    onClick={() => onSelectVehicle?.(vehicle.name)}
                    className="text-xs font-bold text-[#103B2F]/75 underline-offset-4 hover:text-[#103B2F] hover:underline"
                  >
                    Fill in form
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Prem Tours & Travels, I would like to book the ${vehicle.name}. Please share availability and quote.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#103B2F] px-5 py-2.5 text-xs font-extrabold text-white transition-all hover:bg-[#20C997] hover:text-[#103B2F]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Book Now</span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
