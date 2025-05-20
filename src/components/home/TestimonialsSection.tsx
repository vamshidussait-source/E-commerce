const testimonials = [
  {
    quote:
      "Amazing quality and fast delivery. The sale prices are unbeatable!",
    name: "Priya S.",
    role: "Verified Buyer",
  },
  {
    quote:
      "Love the curated collections. Every order feels like a premium experience.",
    name: "Rahul M.",
    role: "Verified Buyer",
  },
  {
    quote:
      "Easy returns and great customer support. My go-to fashion destination.",
    name: "Ananya K.",
    role: "Verified Buyer",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="border-t border-[#eee] py-12">
      <div className="mb-8 text-center">
        <h2 className="text-xl font-black uppercase tracking-wide text-[#1a1a1a] sm:text-2xl">
          What Our Customers Say
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {testimonials.map((item) => (
          <article
            key={item.name}
            className="border border-[#eee] bg-white p-6"
          >
            <div className="mb-3 flex gap-0.5 text-[#496379]">
              {"★★★★★".split("").map((star, i) => (
                <span key={i} className="text-sm">
                  {star}
                </span>
              ))}
            </div>
            <p className="text-sm leading-relaxed text-[#666]">
              &ldquo;{item.quote}&rdquo;
            </p>
            <div className="mt-4 border-t border-[#eee] pt-4">
              <p className="text-sm font-bold text-[#1a1a1a]">{item.name}</p>
              <p className="text-xs text-[#999]">{item.role}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
