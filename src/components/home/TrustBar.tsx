export default function TrustBar() {
  return (
    <section className="mt-10 overflow-hidden rounded-4xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 px-4 py-6 shadow-2xl sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-zinc-200 sm:flex-row sm:items-center sm:justify-center sm:gap-10">
        <div className="flex items-center justify-center gap-3 rounded-3xl border border-white/10 bg-white/5 px-4 py-3">
          <span className="text-amber-300">Free Shipping</span>
          <span className="text-zinc-500">•</span>
          <span>7-Day Returns</span>
        </div>
        <div className="flex items-center justify-center gap-3 rounded-3xl border border-white/10 bg-white/5 px-4 py-3">
          <span className="text-amber-300">Secure Checkout</span>
          <span className="text-zinc-500">•</span>
          <span>Easy payment options</span>
        </div>
        <div className="flex items-center justify-center gap-3 rounded-3xl border border-white/10 bg-white/5 px-4 py-3">
          <span className="text-amber-300">Style Guarantee</span>
          <span className="text-zinc-500">•</span>
          <span>Wardrobe-ready pieces</span>
        </div>
      </div>
    </section>
  );
}
