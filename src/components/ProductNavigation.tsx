"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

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
    <div className="w-full bg-primary text-white border-b border-white/10 pt-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-6 overflow-x-auto scrollbar-hide">
          {productTypes.map((product) => {
            const isActive = pathname === product.href;
            return (
              <Link
                key={product.href}
                href={product.href}
                className={`relative py-4 text-xs uppercase tracking-[0.16em] font-bold whitespace-nowrap transition-colors duration-200 ${
                  isActive ? "text-accent" : "text-white/55 hover:text-white"
                }`}
              >
                {product.name}
                {isActive && (
                  <motion.span
                    layoutId="productSubnavActive"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent"
                  />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
