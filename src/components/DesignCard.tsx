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
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{
          duration: 0.3,
          delay: Math.min((index % 8) * 0.03, 0.21),
          ease: [0.22, 1, 0.36, 1],
        }}
        className="group relative bg-white border border-black/10 hover:border-accent transition-all duration-300 shadow-sm hover:shadow-luxury flex flex-col"
      >
        {/* Image Stage */}
        <div
          onClick={() => setLightboxOpen(true)}
          className="relative aspect-square w-full bg-secondary p-6 flex items-center justify-center overflow-hidden cursor-zoom-in"
        >
          <span className="absolute top-3.5 left-3.5 z-10 px-2.5 py-1 bg-primary text-accent text-[10px] font-bold tracking-[0.16em]">
            #{String(index + 1).padStart(2, "0")}
          </span>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxOpen(true);
            }}
            aria-label={`Preview ${title}`}
            className="absolute top-3.5 right-3.5 z-10 w-8 h-8 bg-white border border-black/10 text-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-accent hover:border-accent cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          <div className="w-full h-full flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageSrc}
              alt={title}
              loading="lazy"
              decoding="async"
              className="max-w-full max-h-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </div>

          <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-primary/80 via-primary/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center">
            <a
              href="/#contact"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-accent text-primary text-[11px] uppercase tracking-[0.14em] font-extrabold hover:bg-yellow-400 transition-colors"
            >
              Request Quote
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Clean Architectural Footer */}
        <div className="px-5 py-4 bg-white border-t border-black/8 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-heading text-sm font-bold text-primary truncate group-hover:text-accent transition-colors duration-200">
              {title}
            </h3>
            <p className="text-[11px] uppercase tracking-wider text-primary/45 mt-0.5">
              Custom Colors &amp; Sizing
            </p>
          </div>
          <a
            href="/#contact"
            aria-label={`Inquire about ${title}`}
            className="w-8 h-8 border border-black/10 group-hover:bg-primary group-hover:border-primary text-primary/65 group-hover:text-accent flex items-center justify-center transition-colors duration-200 flex-shrink-0"
          >
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-white p-6 sm:p-8 shadow-2xl border border-black/15"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close preview"
                className="absolute top-4 right-4 w-9 h-9 border border-black/15 hover:bg-primary hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-square max-h-[65vh] w-full flex items-center justify-center bg-secondary p-6 border border-black/8">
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
                  className="inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-yellow-500 text-primary font-extrabold text-xs uppercase tracking-[0.14em] transition-colors"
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
