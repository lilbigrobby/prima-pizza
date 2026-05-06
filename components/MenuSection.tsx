"use client";

import { useState } from "react";
import { menuCategories, type MenuItem } from "@/data/menu";
import { ShoppingCart } from "lucide-react";

function PriceDisplay({ item }: { item: MenuItem }) {
  if (item.sizes && item.sizes.length > 0) {
    return (
      <div className="flex gap-3 flex-wrap mt-1">
        {item.sizes.map((s) => (
          <span key={s.size} className="text-sm text-[#e8ddd3]">
            <span className="text-[#e8ddd3]/60">{s.size}</span>{" "}
            <span className="text-[#D4A017] font-semibold">{s.price}</span>
          </span>
        ))}
      </div>
    );
  }
  if (item.price) {
    return (
      <span className="text-[#D4A017] font-semibold mt-1 block">{item.price}</span>
    );
  }
  return null;
}

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <div className="border border-[#3d1a00] rounded-xl p-5 hover:border-[#C8102E]/40 transition-colors bg-[#1a0a00]/60">
      <div className="flex justify-between items-start gap-3">
        <div className="flex-1 min-w-0">
          <h4 className="text-[#FFF8F0] font-semibold text-base leading-snug">{item.name}</h4>
          {item.description && (
            <p className="text-[#e8ddd3]/70 text-sm mt-1 leading-snug">{item.description}</p>
          )}
          <PriceDisplay item={item} />
          {item.note && (
            <p className="text-[#e8ddd3]/50 text-xs mt-1.5 italic">{item.note}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function MenuSection() {
  const [activeId, setActiveId] = useState(menuCategories[0].id);
  const active = menuCategories.find((c) => c.id === activeId)!;

  return (
    <section id="menu" className="py-24 bg-[#1a0a00]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="text-center mb-12">
          <p className="text-[#C8102E] uppercase tracking-widest text-sm font-semibold mb-3">
            Crafted with Passion
          </p>
          <h2 className="font-playfair text-4xl sm:text-5xl text-[#FFF8F0] font-bold">
            Our Menu
          </h2>
        </div>

        {/* Category tabs — scrollable on mobile */}
        <div className="overflow-x-auto pb-2 mb-10 -mx-4 px-4">
          <div className="flex gap-2 min-w-max">
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveId(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                  activeId === cat.id
                    ? "bg-[#C8102E] text-white"
                    : "bg-[#2a1200] text-[#e8ddd3] hover:bg-[#3d1a00]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category note */}
        {active.note && (
          <div className="mb-6 bg-[#2a1200] border border-[#3d1a00] rounded-xl px-5 py-3">
            <p className="text-[#e8ddd3]/80 text-sm">{active.note}</p>
          </div>
        )}

        {/* Menu items grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {active.items.map((item, i) => (
            <MenuCard key={i} item={item} />
          ))}
        </div>

        {/* Order CTA */}
        <div className="mt-14 text-center">
          <p className="text-[#e8ddd3] mb-4">For the fastest service, we recommend calling us directly — but online ordering works too!</p>
          <a
            href="https://slicelife.com/restaurants/nj/colts-neck/07722/la-famiglia-prima/menu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#C8102E] hover:bg-[#a50d25] text-white font-bold text-lg px-8 py-4 rounded-full transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            <ShoppingCart size={20} />
            Order Online Now
          </a>
        </div>
      </div>

      {/* Floating mobile order button */}
      <div className="fixed bottom-5 left-0 right-0 flex justify-center z-40 pointer-events-none sm:hidden">
        <a
          href="https://slicelife.com/restaurants/nj/colts-neck/07722/la-famiglia-prima/menu"
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto bg-[#C8102E] hover:bg-[#a50d25] text-white font-bold px-6 py-3.5 rounded-full shadow-2xl flex items-center gap-2 transition-colors"
        >
          <ShoppingCart size={18} />
          Order Online
        </a>
      </div>
    </section>
  );
}
