import { ArrowRight, Car, Clock, ShieldCheck, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "../data/siteConfig";
import SmartBookingForm from "./SmartBookingForm";

export default function HeroSection({ selectedVehicle }) {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] overflow-hidden bg-[#103B2F] pt-28 pb-16 lg:pt-32 lg:pb-24 flex items-center"
    >
      {/* Background image with luxury forest-green gradient overlay */}
      <div className="absolute inset-0">
        <img
          src={SITE_CONFIG.heroImage}
          alt="Luxury vehicle on a scenic Maharashtra highway"
          className="h-full w-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#103B2F] via-[#103B2F]/85 to-[#103B2F]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#103B2F] via-transparent to-[#103B2F]/40" />
      </div>

      {/* Subtle gold & emerald ambient glows */}
      <div className="pointer-events-none absolute -top-24 right-10 h-96 w-96 rounded-full bg-[#20C997]/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-[#D5AD62]/10 blur-3xl" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:col-span-7 text-white"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D5AD62]/40 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#D5AD62] backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#20C997] animate-pulse" />
            Pune · Maharashtra · Chauffeur-Driven
          </div>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Every Journey,{" "}
            <span className="bg-gradient-to-r from-[#20C997] via-[#8ef3d1] to-[#D5AD62] bg-clip-text text-transparent">
              Elevated.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl font-display text-xl font-medium text-[#F7F5EF] sm:text-2xl">
            Experience premium, safe and comfortable travel with Prem Tours &amp; Travels.
          </p>

          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#F7F5EF]/80 sm:text-lg">
            Your trusted travel partner for Pune city rides, airport transfers,
            outstation journeys and corporate travel.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#booking-form"
              className="inline-flex items-center gap-2 rounded-full bg-[#20C997] px-7 py-3.5 text-sm font-extrabold text-[#103B2F] shadow-lg transition-all hover:bg-[#D5AD62] hover:text-[#103B2F]"
            >
              <span>Plan Your Ride</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#fleet"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all hover:border-[#20C997] hover:bg-white/15"
            >
              <Car className="h-4 w-4 text-[#20C997]" aria-hidden="true" />
              <span>Explore Our Fleet</span>
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6 text-sm font-semibold text-[#F7F5EF]/90">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#20C997]" aria-hidden="true" />
              Verified Drivers
            </span>
            <span className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#D5AD62]" aria-hidden="true" />
              Clean AC Vehicles
            </span>
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#20C997]" aria-hidden="true" />
              24/7 Assistance
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="lg:col-span-5"
        >
          <SmartBookingForm selectedVehicle={selectedVehicle} />
        </motion.div>
      </div>
    </section>
  );
}
