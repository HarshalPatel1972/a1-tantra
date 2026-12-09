"use client";

import { useState } from "react";
import { sendBookingRequest } from "@/utils/emailjs";
import { trackBooking } from "@/lib/gtag";
import {
  isValidHumanName,
  isValidIndianPhone,
  normalizeIndianPhone,
} from "@/lib/validation";
import { TANTRA_PATH_TITLES } from "@/data/tantra-paths";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    sessionType: "Kaya Tantra",
    city: "",
    website: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sessionTypes = [
    ...TANTRA_PATH_TITLES,
    "Unsure / General Guidance",
  ];

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    
    if (name === "phone") {
      setFormData((prev) => ({ ...prev, phone: normalizeIndianPhone(value) }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isValidHumanName(formData.name)) {
      setError("Please enter a valid human name (letters only).");
      return;
    }

    if (!isValidIndianPhone(formData.phone)) {
      setError("Please enter a valid 10-digit Indian WhatsApp number.");
      return;
    }

    setLoading(true);

    try {
      const result = await sendBookingRequest(
        formData.name,
        formData.phone,
        formData.sessionType,
        formData.city,
        formData.website
      );

      if (result.ok) {
        trackBooking();
        setSubmitted(true);
        setFormData({
          name: "",
          phone: "",
          sessionType: "Kaya Tantra",
          city: "",
          website: "",
        });
        setTimeout(() => setSubmitted(false), 8000);
      } else {
         setError(result.error || "Something went wrong. Please try again.");
      }
    } catch {
       setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto">
      {submitted && (
        <div className="mb-8 p-6 bg-soft-gold/10 border border-soft-gold/30 text-deep-brown rounded-2xl flex items-center gap-4 animate-fade-in shadow-inner">
           <span className="text-3xl">🕉️</span>
           <div>
             <p className="font-title text-lg font-bold">Request Received!</p>
             <p className="text-sm opacity-80 font-medium">We usually reply within 2-4 hours on WhatsApp to coordinate.</p>
           </div>
        </div>
      )}

      {error && (
        <div className="mb-8 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center gap-3 animate-fade-in">
           <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
           </svg>
           <p className="text-sm font-bold">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          type="text"
          name="website"
          value={formData.website}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <div className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="block text-xs font-black uppercase tracking-widest text-deep-brown/80 mb-2"
            >
              Your Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="e.g. Rahul Sharma"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-5 py-4 border-2 border-deep-brown/15 rounded-xl focus:outline-none focus:border-accent-red bg-white font-body font-bold text-deep-brown placeholder:text-deep-brown/45"
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block text-xs font-black uppercase tracking-widest text-deep-brown/80 mb-2"
            >
              WhatsApp Number
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-5 text-deep-brown/70 font-bold border-r-2 border-deep-brown/15 pr-3 select-none pointer-events-none">
                +91
              </span>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="98765 43210"
                maxLength={10}
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full pl-[4.5rem] pr-5 py-4 border-2 border-deep-brown/15 rounded-xl focus:outline-none focus:border-accent-red bg-white font-body font-bold text-deep-brown placeholder:text-deep-brown/45"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="sessionType"
                className="block text-xs font-black uppercase tracking-widest text-deep-brown/80 mb-2"
              >
                Therapy Path
              </label>
              <div className="relative">
                <select
                  id="sessionType"
                  name="sessionType"
                  value={formData.sessionType}
                  onChange={handleChange}
                  className="w-full px-5 py-4 pr-12 border-2 border-deep-brown/15 rounded-xl focus:outline-none focus:border-accent-red bg-white font-body font-bold text-deep-brown appearance-none cursor-pointer"
                >
                  {sessionTypes.map((type) => (
                    <option key={type} value={type} className="bg-white text-deep-brown dark:bg-[#2A221E] dark:text-[#E8DDD4]">
                      {type}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-accent-red">
                  <svg className="w-6 h-6 stroke-[3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="city"
                className="block text-xs font-black uppercase tracking-widest text-deep-brown/80 mb-2"
              >
                Preferred City (Optional)
              </label>
              <input
                type="text"
                id="city"
                name="city"
                placeholder="e.g. Mumbai, Delhi, Bangalore"
                value={formData.city}
                onChange={handleChange}
                className="w-full px-5 py-4 border-2 border-deep-brown/15 rounded-xl focus:outline-none focus:border-accent-red bg-white font-body font-bold text-deep-brown placeholder:text-deep-brown/45"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-6 bg-[#E44426] text-white font-black rounded-xl hover:bg-white hover:text-[#E44426] border-4 border-[#E44426] transition-all disabled:opacity-50 uppercase tracking-[0.2em] text-sm shadow-[0_20px_40px_-10px_rgba(228,68,38,0.4)] flex items-center justify-center gap-3 group active:scale-95 cursor-pointer"
        >
          {loading ? (
            "PROCESSING..."
          ) : (
            <>
              Submit Booking Request
              <span className="group-hover:translate-x-2 transition-transform text-xl">→</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
