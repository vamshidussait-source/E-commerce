import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#eee] bg-[#fafafa]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1a1a1a]">
              WeShop
            </h4>
            <ul className="mt-4 space-y-2">
              {["Who We Are", "Terms & Conditions", "We Respect Your Privacy", "Fees & Payments"].map(
                (item) => (
                  <li key={item}>
                    <Link href="/products" className="text-xs text-[#666] hover:text-[#1a1a1a]">
                      {item}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1a1a1a]">
              Help
            </h4>
            <ul className="mt-4 space-y-2">
              {["Track your order", "FAQ", "Returns", "Cancellations", "Payments"].map(
                (item) => (
                  <li key={item}>
                    <Link href="/orders" className="text-xs text-[#666] hover:text-[#1a1a1a]">
                      {item}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1a1a1a]">
              Shop by
            </h4>
            <ul className="mt-4 space-y-2">
              {[
                { label: "All", href: "/products" },
                { label: "Men", href: "/products?category=mens-shoes" },
                { label: "Women", href: "/products?category=womens-dresses" },
                { label: "Beauty", href: "/products?category=beauty" },
                { label: "Home", href: "/products?category=home-decoration" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-xs text-[#666] hover:text-[#1a1a1a]">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1a1a1a]">
              Follow Us
            </h4>
            <div className="mt-4 flex gap-3">
              {["Facebook", "Instagram", "Twitter", "Pinterest"].map((social) => (
                <span
                  key={social}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#ddd] text-[10px] font-bold text-[#666]"
                  title={social}
                >
                  {social[0]}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#eee] pt-6 text-center text-xs text-[#999]">
          © {new Date().getFullYear()}WeShop. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
