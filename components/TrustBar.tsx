import { Clock, UtensilsCrossed, ShoppingBag, Truck, PartyPopper } from "lucide-react";

const items = [
  { icon: Clock, text: "Open 11AM Daily" },
  { icon: UtensilsCrossed, text: "Dine-In" },
  { icon: ShoppingBag, text: "Curbside Pickup" },
  { icon: Truck, text: "No-Contact Delivery" },
  { icon: PartyPopper, text: "Catering Available" },
];

export default function TrustBar() {
  return (
    <section className="bg-[#C8102E] py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
          {items.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2 text-white">
              <Icon size={16} className="shrink-0" />
              <span className="text-sm font-semibold whitespace-nowrap">{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
