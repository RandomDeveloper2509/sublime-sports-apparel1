"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const productTypes = [
  { name: "Baseball", href: "/products/baseball" },
  { name: "Basketball", href: "/products/basketball" },
  { name: "Soccer", href: "/products/soccer" },
  { name: "Football", href: "/products/football" },
  { name: "Ice Hockey", href: "/products/icehockey" },
  { name: "Athletic Apparel", href: "/products/athleticapparel" },
  { name: "Hoodies", href: "/products/sublimatedhoodies" },
  { name: "T-Shirts & Polo", href: "/products/sublimatedtshirtpolo" },
  { name: "Wrestling Singlet", href: "/products/wrestlingsinglet" },
  { name: "Jackets", href: "/products/jackets" },
  { name: "Sweatshirts", href: "/products/sweatshirts" },
  { name: "Workwear", href: "/products/workwear" },
];

export default function ProductNavigation() {
  const pathname = usePathname();

  return (
    <div className="w-full bg-primary text-white border-b border-white/10 pt-24 pb-6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
          <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.2em] font-bold">
            <Link href="/" className="text-white/45 hover:text-accent transition-colors">
              Home
            </Link>
            <span className="text-white/25">/</span>
            <Link href="/#products" className="text-white/45 hover:text-accent transition-colors">
              Products
            </Link>
            <span className="text-white/25">/</span>
            <span className="text-accent">Categories</span>
          </div>
          <span className="hidden sm:inline text-[11px] uppercase tracking-[0.18em] text-white/40 font-semibold">
            {productTypes.length} Collections
          </span>
        </div>

        <nav aria-label="Product categories" className="flex flex-wrap gap-2">
          {productTypes.map((product, index) => {
            const isActive = pathname === product.href;
            return (
              <Link
                key={product.href}
                href={product.href}
                className={`inline-flex items-center gap-2 px-3.5 py-2 border text-[11px] uppercase tracking-[0.14em] font-bold whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? "bg-accent text-primary border-accent shadow-[0_4px_20px_rgba(212,175,55,0.22)]"
                    : "bg-white/[0.03] text-white/75 border-white/10 hover:border-accent/50 hover:text-white hover:bg-white/[0.07]"
                }`}
              >
                <span
                  className={`text-[10px] font-heading ${
                    isActive ? "text-primary/70" : "text-accent/70"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{product.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
