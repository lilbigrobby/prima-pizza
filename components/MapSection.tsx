import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";

const hours = [
  { day: "Monday – Thursday", time: "11:00 AM – 9:30 PM" },
  { day: "Friday – Saturday", time: "11:00 AM – 10:30 PM" },
  { day: "Sunday", time: "11:00 AM – 9:30 PM" },
];

export default function MapSection() {
  return (
    <section id="contact" className="py-24 bg-[#2a1200]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#C8102E] uppercase tracking-widest text-sm font-semibold mb-3">
            Come Visit Us
          </p>
          <h2 className="font-playfair text-4xl sm:text-5xl text-[#FFF8F0] font-bold">
            Find Us
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Map embed */}
          <div className="rounded-2xl overflow-hidden border border-[#3d1a00] aspect-video lg:aspect-auto lg:h-96">
            <iframe
              title="Prima Pizza Location"
              src="https://maps.google.com/maps?q=943+NJ-34,+Colts+Neck,+NJ+07722&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "300px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Info */}
          <div className="space-y-8">
            {/* Address */}
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-[#C8102E]/20 rounded-xl flex items-center justify-center shrink-0">
                <MapPin size={20} className="text-[#C8102E]" />
              </div>
              <div>
                <p className="text-[#e8ddd3] text-sm font-semibold uppercase tracking-wide mb-1">
                  Address
                </p>
                <p className="text-[#FFF8F0] text-lg font-semibold">943 RT 34</p>
                <p className="text-[#FFF8F0] text-lg font-semibold">Colts Neck, NJ 07722</p>
                <a
                  href="https://maps.google.com/?q=943+NJ-34,+Colts+Neck,+NJ+07722"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#D4A017] hover:text-[#FFF8F0] text-sm font-semibold mt-2 transition-colors"
                >
                  Get Directions <ExternalLink size={13} />
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-[#C8102E]/20 rounded-xl flex items-center justify-center shrink-0">
                <Phone size={20} className="text-[#C8102E]" />
              </div>
              <div>
                <p className="text-[#e8ddd3] text-sm font-semibold uppercase tracking-wide mb-1">
                  Phone
                </p>
                <a
                  href="tel:7329435315"
                  className="text-[#FFF8F0] text-xl font-bold hover:text-[#D4A017] transition-colors"
                >
                  (732) 943-5315
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-[#C8102E]/20 rounded-xl flex items-center justify-center shrink-0">
                <Clock size={20} className="text-[#C8102E]" />
              </div>
              <div>
                <p className="text-[#e8ddd3] text-sm font-semibold uppercase tracking-wide mb-2">
                  Hours
                </p>
                <div className="space-y-1.5">
                  {hours.map((h) => (
                    <div key={h.day} className="flex gap-4 text-sm">
                      <span className="text-[#e8ddd3] w-48 shrink-0">{h.day}</span>
                      <span className="text-[#FFF8F0] font-semibold">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order / Call CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="https://slicelife.com/restaurants/nj/colts-neck/07722/la-famiglia-prima/menu"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#C8102E] hover:bg-[#a50d25] text-white font-bold px-6 py-3 rounded-full text-center transition-colors"
              >
                Order Online
              </a>
              <a
                href="tel:7329435315"
                className="border-2 border-[#FFF8F0]/30 hover:border-[#FFF8F0] text-[#FFF8F0] font-bold px-6 py-3 rounded-full text-center transition-colors"
              >
                Call to Order
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
