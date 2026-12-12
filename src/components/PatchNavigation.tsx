"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const patchTypes = [
  { name: "Embroidered", href: "/patches/embroidered" },
  { name: "Sublimated", href: "/patches/sublimated" },
  { name: "Woven", href: "/patches/woven" },
  { name: "PVC", href: "/patches/pvc" },
  { name: "Leather", href: "/patches/leather" },
  { name: "Chenille", href: "/patches/chenille" },
];

export default function PatchNavigation() {
  const pathname = usePathname();

  return (
    <div className="w-full bg-primary text-white border-b border-white/10 pt-24">
      <div className="max-w-7xl mx-auto px-6 py-3">
        <nav
          aria-label="Patch categories"
          className="flex flex-wrap items-center justify-start md:justify-center gap-x-7 gap-y-2"
        >
          {patchTypes.map((patch) => {
            const isActive = pathname === patch.href;
            return (
              <Link
                key={patch.href}
                href={patch.href}
                className={`relative py-2 text-[11px] uppercase tracking-[0.15em] font-bold whitespace-nowrap transition-colors duration-200 ${
                  isActive ? "text-accent" : "text-white/60 hover:text-white"
                }`}
              >
                {patch.name} Patches
                {isActive && (
                  <motion.span
                    layoutId="patchSubnavActive"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent"
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
