import { Star, Quote } from "lucide-react";

const reviews = [
  {
    text: "Prima Pizza delivered in service, atmosphere, and most especially FOOD.",
    author: "Google Reviewer",
  },
  {
    text: "The staff is amazing and treats their customers like family.",
    author: "Google Reviewer",
  },
  {
    text: "Delicious food, good size portion for price paid.",
    author: "Google Reviewer",
  },
];

export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-24 bg-[#2a1200]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#C8102E] uppercase tracking-widest text-sm font-semibold mb-3">
            What People Are Saying
          </p>
          <h2 className="font-playfair text-4xl sm:text-5xl text-[#FFF8F0] font-bold mb-6">
            Our Guests Love Us
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="flex text-[#D4A017]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={28} fill="#D4A017" stroke="none" />
              ))}
            </div>
            <span className="text-[#FFF8F0] text-3xl font-bold font-playfair">4.7</span>
            <span className="text-[#e8ddd3] text-lg">/ 5</span>
          </div>
          <p className="text-[#e8ddd3] mt-2">Based on 197 Google Reviews</p>
        </div>

        {/* Review cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="bg-[#1a0a00] border border-[#3d1a00] rounded-2xl p-8 relative"
            >
              <Quote
                size={32}
                className="text-[#C8102E] opacity-40 absolute top-6 right-6"
              />
              <div className="flex text-[#D4A017] mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={16} fill="#D4A017" stroke="none" />
                ))}
              </div>
              <p className="text-[#FFF8F0] text-lg leading-relaxed mb-6 font-playfair italic">
                &ldquo;{review.text}&rdquo;
              </p>
              <p className="text-[#e8ddd3] text-sm font-semibold">{review.author}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="https://maps.google.com/?cid=8RJ5+MG+Colts+Neck,+New+Jersey"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#D4A017] hover:text-[#FFF8F0] font-semibold transition-colors text-lg"
          >
            See all reviews on Google →
          </a>
        </div>
      </div>
    </section>
  );
}
