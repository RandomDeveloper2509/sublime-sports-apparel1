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
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-8 overflow-x-auto scrollbar-hide">
          {patchTypes.map((patch) => {
            const isActive = pathname === patch.href;
            return (
              <Link
                key={patch.href}
                href={patch.href}
                className={`relative py-4 text-xs uppercase tracking-[0.16em] font-bold whitespace-nowrap transition-colors duration-200 ${
                  isActive ? "text-accent" : "text-white/55 hover:text-white"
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
        </div>
      </div>
    </div>
  );
}
