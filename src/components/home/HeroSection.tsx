import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900">
      {/* Animated background gradient */}
      <div className="absolute inset-0 opacity-50">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,_rgba(168,85,247,0.3),_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,_rgba(59,130,246,0.3),_transparent_50%)]" />
      </div>

      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-20"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-purple-950/40 to-slate-950/95" />

      {/* Floating decorative elements */}
      <div className="absolute top-20 -left-40 w-80 h-80 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
      <div className="absolute -bottom-32 right-20 w-80 h-80 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000" />

      <div className="relative mx-auto flex min-h-[70vh] max-w-7xl items-end px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-3xl">
          <div className="group relative">
            {/* Gradient border effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 via-purple-400 to-blue-400 rounded-[48px] opacity-0 group-hover:opacity-20 blur transition duration-500" />

            <div className="relative rounded-[48px] border border-white/20 bg-gradient-to-br from-white/10 via-white/5 to-white/10 p-8 backdrop-blur-2xl sm:p-12 shadow-2xl">
              {/* Top accent */}
              <div className="absolute -top-3 left-8 bg-gradient-to-r from-amber-400 to-orange-400 px-4 py-1 rounded-full text-xs font-bold text-white/90 uppercase tracking-[0.3em]">
                ✨ Premium Collection
              </div>

              <h1 className="mt-8 text-5xl sm:text-7xl font-black tracking-tight text-white leading-[1.1]">
                Elevate Your{" "}
                <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-300 bg-clip-text text-transparent">
                  Style Game
                </span>
              </h1>
              <p className="mt-6 text-lg leading-8 text-white/80 sm:text-xl max-w-2xl">
                Discover a curated collection of premium fashion, fast delivery,
                and easy returns. Transform your wardrobe with pieces designed
                for modern living.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  href="/products"
                  className="group relative inline-flex min-w-[12rem] items-center justify-center rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-8 py-4 text-sm font-bold text-white shadow-xl transition hover:shadow-2xl hover:-translate-y-1 overflow-hidden"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 opacity-0 group-hover:opacity-100 transition duration-300" />
                  <span className="relative flex items-center gap-2">
                    🛒 Shop Now
                  </span>
                </Link>
                <Link
                  href="/products?category=womens-dresses"
                  className="group relative inline-flex min-w-[12rem] items-center justify-center rounded-full border-2 border-white/30 bg-white/10 px-8 py-4 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20 hover:border-white/50 hover:-translate-y-1"
                >
                  <span className="flex items-center gap-2">
                    📸 Browse Collections
                  </span>
                </Link>
              </div>

              {/* Stats at bottom */}
              <div className="mt-10 pt-6 border-t border-white/10 flex gap-6 sm:gap-10">
                <div className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-black text-amber-300">
                    50K+
                  </span>
                  <span className="text-xs text-white/70 uppercase tracking-widest">
                    Happy Customers
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-black text-blue-300">
                    2.4★
                  </span>
                  <span className="text-xs text-white/70 uppercase tracking-widest">
                    Avg Rating
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-black text-green-300">
                    24H
                  </span>
                  <span className="text-xs text-white/70 uppercase tracking-widest">
                    Fast Delivery
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
