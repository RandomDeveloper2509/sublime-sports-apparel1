"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-20 bg-secondary border-t border-black/8">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden bg-primary border border-accent/30 p-12 md:p-20"
        >
          <div className="absolute inset-0 z-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero-banner.png"
              alt=""
              className="w-full h-full object-cover object-center opacity-20"
              loading="lazy"
              decoding="async"
              aria-hidden
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/70" />
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-6 h-[1.5px] bg-accent" />
                <span className="text-xs font-bold uppercase tracking-[0.24em] text-accent">
                  Start Your Project
                </span>
              </div>
              <h2 className="font-heading text-4xl md:text-6xl font-extrabold text-white leading-[1.08] tracking-tight">
                Ready to Build Your{" "}
                <span className="text-gradient-gold">Sportswear Brand?</span>
              </h2>
              <p className="mt-6 text-white/70 text-base md:text-lg leading-relaxed max-w-xl">
                Partner with a supplier that cares about your success as much as you do. Get a free, no-obligation quote today.
              </p>
            </div>

            <a
              href="#contact"
              className="group btn-shimmer inline-flex items-center gap-2.5 bg-accent hover:bg-yellow-500 text-primary px-9 py-4 text-xs sm:text-sm uppercase tracking-[0.16em] font-extrabold transition-colors flex-shrink-0 self-start lg:self-end"
            >
              Request Free Quote
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
