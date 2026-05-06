"use client";

import { useForm, ValidationError } from "@formspree/react";
import { Send, Check, ChevronRight } from "lucide-react";

const highlights = [
  "Pasta trays — stuffed shells, penne vodka, baked ziti & more",
  "Entree trays — chicken parm, marsala, francese & more",
  "Salads — garden, antipasto, caprese, chef's salad",
  "Specialty entrees — salmon, shrimp, ribs, brisket (market price)",
  "Dessert — cannoli trays, cheesecake, brownies & fresh fruit",
  "Sub & wrap platters for any group size",
  "Custom menus for any budget — breakfast, lunch, or dinner",
];

const inputCls =
  "w-full bg-[#1a0a00] border border-[#3d1a00] text-[#FFF8F0] placeholder-[#e8ddd3]/40 rounded-xl px-4 py-3 focus:outline-none focus:border-[#C8102E] transition-colors text-sm";

export default function CateringSection() {
  const [state, handleSubmit] = useForm("mojrdgkg");

  return (
    <section id="catering" className="py-24 bg-[#1a0a00]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#C8102E] uppercase tracking-widest text-sm font-semibold mb-3">
            For All Occasions
          </p>
          <h2 className="font-playfair text-4xl sm:text-5xl text-[#FFF8F0] font-bold mb-4">
            Catering
          </h2>
          <p className="text-[#e8ddd3] max-w-xl mx-auto">
            From corporate lunches to home celebrations — we create custom menus to satisfy
            any occasion and budget.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: highlights */}
          <div>
            <h3 className="font-playfair text-2xl text-[#FFF8F0] font-semibold mb-6">
              What We Offer
            </h3>
            <ul className="space-y-4 mb-8">
              {highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <ChevronRight size={18} className="text-[#C8102E] shrink-0 mt-0.5" />
                  <span className="text-[#e8ddd3] text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <div className="bg-[#2a1200] border border-[#3d1a00] rounded-2xl p-6">
              <p className="text-[#D4A017] font-semibold mb-2">Tray Pricing</p>
              <p className="text-[#e8ddd3] text-sm">
                Pasta: <strong className="text-[#FFF8F0]">$55 half / $100 full tray</strong>
                <br />
                Entrees: <strong className="text-[#FFF8F0]">$60 half / $110 full tray</strong>
                <br />
                Each half tray serves approx. 10 guests.
              </p>
              <p className="text-[#e8ddd3]/60 text-xs mt-3">
                Order two half trays of the same item and enjoy a discount.
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div className="bg-[#2a1200] border border-[#3d1a00] rounded-2xl p-8">
            <h3 className="font-playfair text-2xl text-[#FFF8F0] font-semibold mb-6">
              Request a Quote
            </h3>

            {state.succeeded ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-900/40 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check size={32} className="text-green-400" />
                </div>
                <h4 className="text-[#FFF8F0] text-xl font-semibold mb-2">Inquiry Sent!</h4>
                <p className="text-[#e8ddd3]">
                  We&apos;ll be in touch shortly to discuss your event.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="text-[#e8ddd3] text-xs font-semibold uppercase tracking-wide mb-1.5 block">
                      Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      required
                      placeholder="Your name"
                      className={inputCls}
                    />
                    <ValidationError field="name" errors={state.errors} className="text-red-400 text-xs mt-1" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="text-[#e8ddd3] text-xs font-semibold uppercase tracking-wide mb-1.5 block">
                      Phone *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      required
                      placeholder="(555) 000-0000"
                      className={inputCls}
                    />
                    <ValidationError field="phone" errors={state.errors} className="text-red-400 text-xs mt-1" />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="text-[#e8ddd3] text-xs font-semibold uppercase tracking-wide mb-1.5 block">
                    Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    className={inputCls}
                  />
                  <ValidationError field="email" errors={state.errors} className="text-red-400 text-xs mt-1" />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="eventDate" className="text-[#e8ddd3] text-xs font-semibold uppercase tracking-wide mb-1.5 block">
                      Event Date
                    </label>
                    <input
                      id="eventDate"
                      type="date"
                      name="eventDate"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="guestCount" className="text-[#e8ddd3] text-xs font-semibold uppercase tracking-wide mb-1.5 block">
                      Guest Count
                    </label>
                    <input
                      id="guestCount"
                      type="number"
                      name="guestCount"
                      placeholder="e.g. 50"
                      min="1"
                      className={inputCls}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="notes" className="text-[#e8ddd3] text-xs font-semibold uppercase tracking-wide mb-1.5 block">
                    Notes / Menu Ideas
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={3}
                    placeholder="Tell us about your event..."
                    className={`${inputCls} resize-none`}
                  />
                </div>

                <ValidationError errors={state.errors} className="text-red-400 text-sm" />

                <button
                  type="submit"
                  disabled={state.submitting}
                  className="w-full bg-[#C8102E] hover:bg-[#a50d25] disabled:opacity-60 text-white font-bold py-4 rounded-full transition-colors flex items-center justify-center gap-2 text-base"
                >
                  {state.submitting ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send size={18} />
                      Send Inquiry
                    </>
                  )}
                </button>

                <p className="text-[#e8ddd3]/50 text-xs text-center">
                  Or call us directly at{" "}
                  <a href="tel:7329435315" className="text-[#D4A017] hover:underline">
                    (732) 943-5315
                  </a>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
