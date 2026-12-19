import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "../data/siteConfig";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    route: "",
    details: "",
  });
  const [status, setStatus] = useState("idle");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.route.trim()) {
      setStatus("error");
      return;
    }
    const msg = [
      "Hello Prem Tours & Travels, I have a travel enquiry:",
      `• Name: ${form.name}`,
      `• Phone: ${form.phone}`,
      `• Pickup / Destination: ${form.route}`,
      `• Details: ${form.details || "Not specified"}`,
    ].join("\n");
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    setForm({ name: "", phone: "", route: "", details: "" });
    setStatus("success");
  };

  const inputClass =
    "w-full rounded-xl border border-[#103B2F]/15 bg-[#F7F5EF]/70 px-4 py-3 text-sm text-[#103B2F] placeholder:text-[#103B2F]/45 focus:border-[#20C997] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#20C997]/20 transition";

  return (
    <section id="contact" className="bg-[#F7F5EF] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#D5AD62]">
            <span className="h-px w-6 bg-[#D5AD62]" />
            Contact Us
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#103B2F] sm:text-4xl lg:text-5xl">
            Speak Directly With Our Pune Team
          </h2>
          <p className="mt-3 text-base text-[#103B2F]/75">
            Have a custom itinerary or need help choosing the right vehicle?
            Reach out by phone, WhatsApp, or visit our Wagholi office.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <a
              href={`tel:${SITE_CONFIG.primaryPhone}`}
              className="flex items-center gap-4 rounded-2xl border border-[#103B2F]/10 bg-white p-5 shadow-sm transition-all hover:border-[#20C997] hover:shadow-card"
            >
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#103B2F] text-[#20C997]">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <span className="block text-xs font-semibold text-[#103B2F]/60">
                  Primary Phone
                </span>
                <strong className="font-display text-base font-bold text-[#103B2F]">
                  {SITE_CONFIG.primaryPhoneDisplay}
                </strong>
              </div>
            </a>

            <a
              href={`tel:${SITE_CONFIG.secondaryPhone}`}
              className="flex items-center gap-4 rounded-2xl border border-[#103B2F]/10 bg-white p-5 shadow-sm transition-all hover:border-[#20C997] hover:shadow-card"
            >
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#103B2F] text-[#D5AD62]">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <span className="block text-xs font-semibold text-[#103B2F]/60">
                  Alternate Phone
                </span>
                <strong className="font-display text-base font-bold text-[#103B2F]">
                  {SITE_CONFIG.secondaryPhoneDisplay}
                </strong>
              </div>
            </a>

            <a
              href={buildWhatsAppUrl(
                "Hello Prem Tours & Travels, I would like to enquire about a cab booking."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-[#103B2F]/10 bg-white p-5 shadow-sm transition-all hover:border-[#20C997] hover:shadow-card"
            >
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#20C997]/15 text-[#103B2F]">
                <MessageCircle className="h-5 w-5 text-[#20C997]" aria-hidden="true" />
              </span>
              <div>
                <span className="block text-xs font-semibold text-[#103B2F]/60">
                  WhatsApp Booking Desk
                </span>
                <strong className="font-display text-base font-bold text-[#103B2F]">
                  Chat for Instant Quote
                </strong>
              </div>
            </a>

            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="flex items-center gap-4 rounded-2xl border border-[#103B2F]/10 bg-white p-5 shadow-sm transition-all hover:border-[#20C997] hover:shadow-card"
            >
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D5AD62]/20 text-[#103B2F]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block text-xs font-semibold text-[#103B2F]/60">
                  Email Address
                </span>
                <strong className="block truncate font-display text-base font-bold text-[#103B2F]">
                  {SITE_CONFIG.email}
                </strong>
              </div>
            </a>

            <div className="flex items-start gap-4 rounded-2xl border border-[#103B2F]/10 bg-white p-5 shadow-sm">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F7F5EF] text-[#103B2F]">
                <MapPin className="h-5 w-5 text-[#20C997]" aria-hidden="true" />
              </span>
              <div>
                <span className="block text-xs font-semibold text-[#103B2F]/60">
                  Pune Office Address
                </span>
                <strong className="font-display text-sm font-bold leading-snug text-[#103B2F]">
                  {SITE_CONFIG.address}
                </strong>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-[#103B2F]/10 bg-white shadow-card">
              <iframe
                title="Prem Tours & Travels Pune Office Location"
                src={SITE_CONFIG.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#103B2F]/10 px-6 py-3.5 text-xs">
                <span className="font-medium text-[#103B2F]/70">
                  Serving Pune, Mumbai Airport &amp; all of Maharashtra
                </span>
                <a
                  href={SITE_CONFIG.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#103B2F] hover:text-[#20C997]"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-[#103B2F]/10 bg-white p-6 sm:p-8 shadow-card"
            >
              <h3 className="font-display text-2xl font-bold text-[#103B2F]">
                Send a Contact Enquiry
              </h3>
              <p className="mt-1 text-sm text-[#103B2F]/70">
                Share your route details and we will open WhatsApp with your
                enquiry ready to send.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1 block text-xs font-bold text-[#103B2F]/80"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, name: e.target.value }));
                      setStatus("idle");
                    }}
                    placeholder="Full name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1 block text-xs font-bold text-[#103B2F]/80"
                  >
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, phone: e.target.value }));
                      setStatus("idle");
                    }}
                    placeholder="+91 ..."
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-route"
                    className="mb-1 block text-xs font-bold text-[#103B2F]/80"
                  >
                    Pickup / Destination
                  </label>
                  <input
                    id="contact-route"
                    type="text"
                    value={form.route}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, route: e.target.value }));
                      setStatus("idle");
                    }}
                    placeholder="Where are you travelling from and to?"
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-details"
                    className="mb-1 block text-xs font-bold text-[#103B2F]/80"
                  >
                    Trip Details (Optional)
                  </label>
                  <textarea
                    id="contact-details"
                    rows="3"
                    value={form.details}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, details: e.target.value }))
                    }
                    placeholder="Dates, preferred vehicle, or passenger count"
                    className={inputClass}
                  />
                </div>
              </div>

              {status === "error" && (
                <p
                  role="alert"
                  className="mt-3 flex items-center gap-2 text-xs font-semibold text-red-600"
                >
                  <AlertCircle className="h-4 w-4" />
                  Please enter your name, phone number, and route.
                </p>
              )}
              {status === "success" && (
                <p
                  role="status"
                  className="mt-3 flex items-center gap-2 text-xs font-semibold text-[#103B2F]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#20C997]" />
                  WhatsApp opened with your enquiry!
                </p>
              )}

              <button
                type="submit"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#103B2F] px-6 py-3.5 text-sm font-extrabold text-white transition-all hover:bg-[#20C997] hover:text-[#103B2F]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Continue on WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
