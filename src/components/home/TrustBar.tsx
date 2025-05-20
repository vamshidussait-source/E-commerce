import Link from "next/link";

export default function TrustBar() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
      <Link
        href="/products"
        className="group flex items-center justify-between overflow-hidden rounded-sm border border-[#eee] bg-gradient-to-r from-[#004c8c] via-[#1565c0] to-[#004c8c] px-6 py-4 text-white transition hover:shadow-md"
      >
        <div className="flex items-center gap-4">
          <div className="rounded bg-white px-3 py-1.5 text-xs font-black text-[#004c8c]">
            HDFC BANK
          </div>
          <div>
            <p className="text-lg font-black tracking-tight sm:text-xl">
              10% INSTANT DISCOUNT*
            </p>
            <p className="text-xs text-white/80 sm:text-sm">
              WITH HDFC BANK EASYEMI ON CREDIT CARD
            </p>
          </div>
        </div>
        <span className="hidden text-xs font-semibold uppercase tracking-wider text-white/90 group-hover:text-white sm:block">
          Click for more details →
        </span>
      </Link>
    </section>
  );
}
