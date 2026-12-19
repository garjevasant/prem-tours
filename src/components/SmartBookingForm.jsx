import { useState } from "react";
import {
  AlertCircle,
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  Navigation,
  Users,
} from "lucide-react";
import { FLEET_VEHICLES } from "../data/fleetData";
import { buildWhatsAppUrl } from "../data/siteConfig";

const INITIAL_FORM = {
  vehicle: "",
  pickup: "",
  drop: "",
  date: "",
  time: "",
  tripType: "One Way",
  passengers: "",
  distance: "",
};

export default function SmartBookingForm({ selectedVehicle = "" }) {
  const [form, setForm] = useState({
    ...INITIAL_FORM,
    vehicle: selectedVehicle,
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error

  // Sync if user clicks "Book Now" on a vehicle card
  if (selectedVehicle && form.vehicle !== selectedVehicle && status === "idle") {
    setForm((prev) => ({ ...prev, vehicle: selectedVehicle }));
  }

  const validate = () => {
    const next = {};
    if (!form.vehicle.trim()) next.vehicle = "Please select a vehicle";
    if (!form.pickup.trim()) next.pickup = "Pickup location is required";
    if (!form.drop.trim()) next.drop = "Drop location is required";
    if (!form.date) next.date = "Travel date is required";
    if (!form.time) next.time = "Pickup time is required";
    if (!form.passengers || Number(form.passengers) < 1)
      next.passengers = "Enter passenger count";
    if (!form.distance || Number(form.distance) < 1)
      next.distance = "Enter approx. distance";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (status !== "idle") setStatus("idle");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      setStatus("error");
      return;
    }

    setStatus("submitting");

    const message = [
      "Hello Prem Tours & Travels, I would like to request a booking enquiry:",
      `• Vehicle: ${form.vehicle}`,
      `• Trip Type: ${form.tripType}`,
      `• Pickup Location: ${form.pickup}`,
      `• Drop Location: ${form.drop}`,
      `• Travel Date: ${form.date}`,
      `• Pickup Time: ${form.time}`,
      `• Passengers: ${form.passengers}`,
      `• Approx. Distance: ${form.distance} km`,
      "",
      "Please share availability and quote.",
    ].join("\n");

    const url = buildWhatsAppUrl(message);
    setTimeout(() => {
      window.open(url, "_blank", "noopener,noreferrer");
      setStatus("success");
    }, 250);
  };

  const inputBase =
    "w-full rounded-xl border bg-[#F7F5EF]/70 px-3.5 py-2.5 text-sm text-[#103B2F] placeholder:text-[#103B2F]/45 focus:border-[#20C997] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#20C997]/20 transition";

  return (
    <form
      id="booking-form"
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[#103B2F]/12 bg-white/95 p-6 sm:p-7 shadow-luxury backdrop-blur-xl"
    >
      <div className="mb-5 flex items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#D5AD62]">
            Instant Enquiry
          </span>
          <h2 className="font-display text-2xl font-bold text-[#103B2F]">
            Plan Your Journey
          </h2>
        </div>
        <span className="rounded-full bg-[#20C997]/15 px-3 py-1 text-xs font-bold text-[#103B2F]">
          24/7 Support
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="booking-vehicle"
            className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#103B2F]/80"
          >
            <Car className="h-3.5 w-3.5 text-[#20C997]" aria-hidden="true" />
            Select Vehicle
          </label>
          <select
            id="booking-vehicle"
            name="vehicle"
            value={form.vehicle}
            onChange={handleChange}
            className={`${inputBase} ${
              errors.vehicle ? "border-red-500" : "border-[#103B2F]/15"
            }`}
          >
            <option value="">Choose a vehicle</option>
            {FLEET_VEHICLES.map((v) => (
              <option key={v.id} value={v.name}>
                {v.name} ({v.categoryLabel})
              </option>
            ))}
          </select>
          {errors.vehicle && (
            <p className="mt-1 text-xs text-red-600">{errors.vehicle}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="booking-pickup"
            className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#103B2F]/80"
          >
            <MapPin className="h-3.5 w-3.5 text-[#20C997]" aria-hidden="true" />
            Pickup Location
          </label>
          <input
            id="booking-pickup"
            name="pickup"
            type="text"
            value={form.pickup}
            onChange={handleChange}
            placeholder="e.g. Pune Airport / Wagholi"
            className={`${inputBase} ${
              errors.pickup ? "border-red-500" : "border-[#103B2F]/15"
            }`}
          />
          {errors.pickup && (
            <p className="mt-1 text-xs text-red-600">{errors.pickup}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="booking-drop"
            className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#103B2F]/80"
          >
            <Navigation className="h-3.5 w-3.5 text-[#20C997]" aria-hidden="true" />
            Drop Location
          </label>
          <input
            id="booking-drop"
            name="drop"
            type="text"
            value={form.drop}
            onChange={handleChange}
            placeholder="e.g. Mumbai Airport / Shirdi"
            className={`${inputBase} ${
              errors.drop ? "border-red-500" : "border-[#103B2F]/15"
            }`}
          />
          {errors.drop && (
            <p className="mt-1 text-xs text-red-600">{errors.drop}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="booking-date"
            className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#103B2F]/80"
          >
            <Calendar className="h-3.5 w-3.5 text-[#20C997]" aria-hidden="true" />
            Travel Date
          </label>
          <input
            id="booking-date"
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
            className={`${inputBase} ${
              errors.date ? "border-red-500" : "border-[#103B2F]/15"
            }`}
          />
          {errors.date && (
            <p className="mt-1 text-xs text-red-600">{errors.date}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="booking-time"
            className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#103B2F]/80"
          >
            <Clock className="h-3.5 w-3.5 text-[#20C997]" aria-hidden="true" />
            Pickup Time
          </label>
          <input
            id="booking-time"
            name="time"
            type="time"
            value={form.time}
            onChange={handleChange}
            className={`${inputBase} ${
              errors.time ? "border-red-500" : "border-[#103B2F]/15"
            }`}
          />
          {errors.time && (
            <p className="mt-1 text-xs text-red-600">{errors.time}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <span className="mb-1 block text-xs font-bold text-[#103B2F]/80">
            Trip Type
          </span>
          <div className="grid grid-cols-2 gap-2">
            {["One Way", "Round Trip"].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, tripType: type }))}
                className={`rounded-xl border py-2.5 text-sm font-bold transition ${
                  form.tripType === type
                    ? "border-[#103B2F] bg-[#103B2F] text-white shadow-sm"
                    : "border-[#103B2F]/15 bg-[#F7F5EF]/70 text-[#103B2F]/80 hover:border-[#20C997]"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="booking-passengers"
            className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#103B2F]/80"
          >
            <Users className="h-3.5 w-3.5 text-[#20C997]" aria-hidden="true" />
            Passengers
          </label>
          <input
            id="booking-passengers"
            name="passengers"
            type="number"
            min="1"
            max="50"
            value={form.passengers}
            onChange={handleChange}
            placeholder="e.g. 4"
            className={`${inputBase} ${
              errors.passengers ? "border-red-500" : "border-[#103B2F]/15"
            }`}
          />
          {errors.passengers && (
            <p className="mt-1 text-xs text-red-600">{errors.passengers}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="booking-distance"
            className="mb-1 block text-xs font-bold text-[#103B2F]/80"
          >
            Approx. Distance (km)
          </label>
          <input
            id="booking-distance"
            name="distance"
            type="number"
            min="1"
            value={form.distance}
            onChange={handleChange}
            placeholder="e.g. 150"
            className={`${inputBase} ${
              errors.distance ? "border-red-500" : "border-[#103B2F]/15"
            }`}
          />
          {errors.distance && (
            <p className="mt-1 text-xs text-red-600">{errors.distance}</p>
          )}
        </div>
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="mt-4 flex items-center gap-2 rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>Please fill in all required trip details above.</span>
        </div>
      )}

      {status === "success" && (
        <div
          role="status"
          className="mt-4 flex items-center gap-2 rounded-xl bg-[#20C997]/15 px-3.5 py-2.5 text-xs font-semibold text-[#103B2F]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#103B2F]" />
          <span>WhatsApp opened with your booking enquiry!</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#20C997] px-6 py-3.5 text-sm font-extrabold text-[#103B2F] shadow-lg transition-all hover:bg-[#103B2F] hover:text-white disabled:opacity-70"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Preparing Enquiry...</span>
          </>
        ) : (
          <>
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Send Enquiry on WhatsApp</span>
          </>
        )}
      </button>

      <p className="mt-3 text-center text-xs text-[#103B2F]/60">
        Direct confirmation · No advance payment required to enquire
      </p>
    </form>
  );
}
