import { Phone, MapPin, ExternalLink } from "lucide-react";

const quickLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Reviews", href: "#reviews" },
  { label: "Catering", href: "#catering" },
  { label: "Find Us", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0f0500] border-t border-[#3d1a00]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="font-playfair text-3xl font-bold mb-3">
              <span className="text-[#C8102E]">PRIMA</span>{" "}
              <span className="text-[#D4A017] text-xl font-normal italic">Pizza</span>
            </div>
            <p className="text-[#e8ddd3]/70 text-sm leading-relaxed max-w-xs">
              Gourmet pizza crafted with passion in Colts Neck, NJ. Under new ownership
              and proud to serve our community.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#FFF8F0] font-semibold text-sm uppercase tracking-widest mb-5">
              Contact
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-[#C8102E] shrink-0 mt-0.5" />
                <p className="text-[#e8ddd3] text-sm">
                  943 RT 34<br />Colts Neck, NJ 07722
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-[#C8102E] shrink-0" />
                <a
                  href="tel:7329435315"
                  className="text-[#e8ddd3] text-sm hover:text-[#FFF8F0] transition-colors"
                >
                  (732) 943-5315
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links + Order */}
          <div>
            <h4 className="text-[#FFF8F0] font-semibold text-sm uppercase tracking-widest mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2 mb-6">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#e8ddd3]/80 text-sm hover:text-[#FFF8F0] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="https://slicelife.com/restaurants/nj/colts-neck/07722/la-famiglia-prima/menu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#e8ddd3]/80 text-sm hover:text-[#FFF8F0] transition-colors inline-flex items-center gap-1"
                >
                  Order on Slice <ExternalLink size={11} />
                </a>
              </li>
            </ul>
            <a
              href="https://slicelife.com/restaurants/nj/colts-neck/07722/la-famiglia-prima/menu"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#C8102E] hover:bg-[#a50d25] text-white font-bold text-sm px-5 py-2.5 rounded-full transition-colors inline-block"
            >
              Order Online →
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#3d1a00] pt-8 flex flex-col sm:flex-row justify-between gap-3 text-[#e8ddd3]/40 text-xs">
          <p>© {new Date().getFullYear()} Prima Pizza. All rights reserved.</p>
          <p>943 RT 34, Colts Neck, NJ 07722 · (732) 943-5315</p>
        </div>
      </div>
    </footer>
  );
}
