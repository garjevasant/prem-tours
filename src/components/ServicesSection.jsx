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

const ICON_STYLES = [
  "bg-[#20C997]/15 text-[#0F9D76] ring-1 ring-[#20C997]/30",
  "bg-[#D5AD62]/20 text-[#B3832E] ring-1 ring-[#D5AD62]/40",
  "bg-sky-500/15 text-sky-600 ring-1 ring-sky-500/30",
  "bg-amber-500/15 text-amber-600 ring-1 ring-amber-500/30",
  "bg-rose-500/15 text-rose-600 ring-1 ring-rose-500/30",
  "bg-violet-500/15 text-violet-600 ring-1 ring-violet-500/30",
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center sm:mx-0 sm:text-left">
          <span className="inline-flex items-center justify-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#20C997] sm:justify-start">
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
            const iconStyle = ICON_STYLES[idx % ICON_STYLES.length];
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group flex flex-col items-center rounded-3xl border border-[#103B2F]/10 bg-[#F7F5EF]/60 p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#20C997]/40 hover:bg-white hover:shadow-luxury sm:items-start sm:text-left"
              >
                <div
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl shadow-sm transition-transform duration-300 group-hover:scale-110 ${iconStyle}`}
                >
                  <Icon className="h-7 w-7" aria-hidden="true" />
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
