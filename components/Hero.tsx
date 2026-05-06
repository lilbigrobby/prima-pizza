import { Phone, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#1a0a00]">
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(200,16,46,0.12) 0%, transparent 70%)",
        }}
      />

      {/* Subtle texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C8102E' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center pt-24 pb-16">
        {/* Rating badge */}
        <div className="inline-flex items-center gap-2 bg-[#2a1200] border border-[#3d1a00] rounded-full px-5 py-2 mb-8">
          <div className="flex text-[#D4A017]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} fill="#D4A017" stroke="none" />
            ))}
          </div>
          <span className="text-[#FFF8F0] text-sm font-semibold">4.7</span>
          <span className="text-[#e8ddd3] text-sm">· 197 Google Reviews</span>
        </div>

        {/* Headline */}
        <h1 className="font-playfair text-5xl sm:text-6xl md:text-7xl font-bold text-[#FFF8F0] leading-tight mb-4">
          Gourmet Pizza
          <br />
          <span className="text-[#C8102E]">in Colts Neck, NJ</span>
        </h1>

        {/* Subheadline */}
        <p className="text-[#e8ddd3] text-lg sm:text-xl mt-6 mb-10 max-w-xl mx-auto leading-relaxed">
          Under New Ownership · Dine-in, Curbside & Delivery
          <br />
          <span className="text-[#D4A017] font-semibold">We Deliver!</span>
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://slicelife.com/restaurants/nj/colts-neck/07722/la-famiglia-prima/menu"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#C8102E] hover:bg-[#a50d25] text-white font-bold text-lg px-8 py-4 rounded-full transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            Order Online →
          </a>
          <a
            href="tel:7329435315"
            className="flex items-center justify-center gap-2 border-2 border-[#FFF8F0]/40 hover:border-[#FFF8F0] text-[#FFF8F0] font-bold text-lg px-8 py-4 rounded-full transition-all duration-200 hover:bg-[#FFF8F0]/5"
          >
            <Phone size={20} />
            Call (732) 943-5315
          </a>
        </div>

        {/* Secondary info */}
        <p className="mt-10 text-[#e8ddd3]/70 text-sm">
          943 RT 34 · Colts Neck, NJ 07722 · Open 11AM Daily
        </p>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#1a0a00] to-transparent pointer-events-none" />
    </section>
  );
}
