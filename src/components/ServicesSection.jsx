import { Briefcase, Bus, MapPin, Plane, Route, Users } from "lucide-react";
import { motion } from "framer-motion";
import { SERVICES } from "../data/fleetData";

const ICON_MAP = {
  MapPin,
  Plane,
  Route,
  Briefcase,
  Users,
  Bus,
};

export default function ServicesSection() {
  return (
    <section id="services" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#20C997]">
            <span className="h-px w-6 bg-[#20C997]" />
            Our Services
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#103B2F] sm:text-4xl lg:text-5xl">
            Tailored Transport for Every Occasion
          </h2>
          <p className="mt-3 text-base text-[#103B2F]/75">
            Whether it’s an early-morning airport transfer or a multi-day family
            pilgrimage across Maharashtra, we handle every detail with care.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.icon] || MapPin;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group rounded-3xl border border-[#103B2F]/10 bg-[#F7F5EF]/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#20C997]/40 hover:bg-white hover:shadow-luxury"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#103B2F] text-[#20C997] shadow-sm transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#103B2F]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#103B2F]/75">
                  {service.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
