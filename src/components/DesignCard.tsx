"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ZoomIn, X } from "lucide-react";

interface DesignCardProps {
  index: number;
  imageSrc?: string;
  title?: string;
}

export default function DesignCard({
  index,
  imageSrc = "/images/hero-banner.png",
  title = `Design #${String(index + 1).padStart(2, "0")}`,
}: DesignCardProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{
          duration: 0.35,
          delay: Math.min((index % 8) * 0.035, 0.24),
          ease: [0.22, 1, 0.36, 1],
        }}
        className="group relative bg-white rounded-2xl overflow-hidden border border-black/8 hover:border-accent/60 shadow-sm hover:shadow-luxury hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
      >
        {/* Image Stage */}
        <div
          onClick={() => setLightboxOpen(true)}
          className="relative aspect-square w-full bg-gradient-to-b from-gray-50 to-white p-6 flex items-center justify-center overflow-hidden cursor-zoom-in"
        >
          {/* Subtle corner index badge */}
          <span className="absolute top-3.5 left-3.5 z-10 px-2.5 py-1 rounded-full bg-primary/90 text-accent text-[11px] font-bold tracking-wider backdrop-blur-sm">
            #{String(index + 1).padStart(2, "0")}
          </span>

          {/* Subtle zoom icon on hover */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxOpen(true);
            }}
            aria-label={`Preview ${title}`}
            className="absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-full bg-white/90 border border-black/10 text-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-accent hover:border-accent shadow-sm cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          {/* Product / Patch Image */}
          <div className="w-full h-full flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageSrc}
              alt={title}
              loading="lazy"
              decoding="async"
              className="max-w-full max-h-full object-contain transition-transform duration-500 ease-out group-hover:scale-105 drop-shadow-md"
            />
          </div>

          {/* Subtle bottom gradient + Request Quote pill on hover */}
          <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-primary/80 via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center">
            <a
              href="/#contact"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-accent text-primary text-xs font-bold shadow-md hover:bg-yellow-400 transition-colors"
            >
              Request Quote
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Clean Card Footer */}
        <div className="px-5 py-4 bg-white border-t border-black/5 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-heading text-base font-bold text-primary truncate group-hover:text-accent transition-colors duration-200">
              {title}
            </h3>
            <p className="text-xs text-primary/45 mt-0.5">Custom Colors &amp; Sizing</p>
          </div>
          <a
            href="/#contact"
            aria-label={`Inquire about ${title}`}
            className="w-9 h-9 rounded-xl bg-light-gray group-hover:bg-primary text-primary/70 group-hover:text-accent flex items-center justify-center transition-colors duration-200 flex-shrink-0"
          >
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </motion.div>

      {/* Lightbox Modal for full-size inspection */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/20"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close preview"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-light-gray hover:bg-primary hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-square max-h-[65vh] w-full flex items-center justify-center bg-gray-50 rounded-2xl p-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageSrc}
                  alt={title}
                  className="max-w-full max-h-full object-contain"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h4 className="font-heading text-xl font-bold text-primary">{title}</h4>
                  <p className="text-sm text-primary/55">
                    100% customizable colors, logos, names &amp; numbers
                  </p>
                </div>
                <a
                  href="/#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-accent to-yellow-600 text-primary font-bold text-sm hover:shadow-gold-glow transition-all"
                >
                  Quote This Design
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
