const testimonials = [
  {
    quote:
      "A refined edit with pieces that feel effortlessly luxe. My favorite purchase this season.",
    name: "Olivia Stone",
    role: "Style Director",
  },
  {
    quote:
      "The fabric, fit, and delivery were all exceptional. The whole experience felt premium.",
    name: "Mia Chen",
    role: "Creative Lead",
  },
  {
    quote:
      "The collection is so polished and easy to wear. Every piece feels like it was curated just for me.",
    name: "Noah James",
    role: "Fashion Editor",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-16">
      <div className="mb-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-500">
          What customers are saying
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
          A premium experience, every time.
        </h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((item) => (
          <article
            key={item.name}
            className="rounded-4xl border border-zinc-200/70 bg-white p-7 shadow-xl shadow-zinc-900/5"
          >
            <p className="text-sm leading-7 text-zinc-700">“{item.quote}”</p>
            <div className="mt-6">
              <p className="font-semibold text-zinc-950">{item.name}</p>
              <p className="mt-1 text-sm text-zinc-500">{item.role}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
