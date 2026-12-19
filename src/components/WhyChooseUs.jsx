import {
  CheckCircle2,
  Clock,
  FileCheck2,
  ShieldCheck,
  Sparkles,
  Wind,
} from "lucide-react";
import { motion } from "framer-motion";
import { WHY_CHOOSE_US } from "../data/fleetData";
import { SITE_CONFIG } from "../data/siteConfig";

const ICON_MAP = {
  ShieldCheck,
  Sparkles,
  Clock,
  CheckCircle2,
  Wind,
  FileCheck2,
};

export default function WhyChooseUs() {
  return (
    <section id="about" className="bg-[#103B2F] py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
              <img
                src={SITE_CONFIG.whyImage}
                alt="Clean luxury car interior prepared for a journey"
                loading="lazy"
                className="h-[420px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#103B2F] via-transparent to-transparent" />
              <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/20 bg-white/95 p-5 text-[#103B2F] backdrop-blur-md">
                <p className="font-display text-lg font-bold">
                  “{SITE_CONFIG.tagline}”
                </p>
                <p className="mt-1 text-xs font-semibold text-[#103B2F]/70">
                  {SITE_CONFIG.brandName} · Pune, Maharashtra
                </p>
              </div>
            </div>
          </motion.div>

          <div className="text-center sm:text-left lg:col-span-7">
            <span className="inline-flex items-center justify-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#D5AD62] sm:justify-start">
              <span className="h-px w-6 bg-[#D5AD62]" />
              Why Choose Us
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              A Higher Standard of Road Travel
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-[#F7F5EF]/80 sm:mx-0">
              We focus on what matters most on every trip: courteous chauffeurs,
              clean AC vehicles, and clear communication from pickup to drop.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {WHY_CHOOSE_US.map((item, idx) => {
                const Icon = ICON_MAP[item.icon] || ShieldCheck;
                const accent =
                  idx % 3 === 0
                    ? "bg-[#20C997]/20 text-[#20C997]"
                    : idx % 3 === 1
                    ? "bg-[#D5AD62]/20 text-[#D5AD62]"
                    : "bg-sky-400/20 text-sky-300";
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-colors hover:border-[#20C997]/40 hover:bg-white/10"
                  >
                    <div className="flex flex-col items-center gap-3.5 text-center sm:flex-row sm:items-start sm:text-left">
                      <span
                        className={`mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${accent}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#F7F5EF]/75">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
