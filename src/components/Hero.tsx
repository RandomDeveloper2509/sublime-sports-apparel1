"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const metrics = [
  { label: "Starting Price", value: "From US$12" },
  { label: "Minimum Order", value: "10 Pieces" },
  { label: "Custom Patches", value: "2–3 Weeks" },
  { label: "Custom Apparel", value: "3–5 Weeks" },
];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-primary">
      {/* Full-resolution background */}
      <div className="absolute inset-0 z-0 hero-bg">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-banner2.png"
          alt="Sublime Sports Apparel — custom uniforms for football, basketball, baseball, soccer and athletics"
          className="absolute inset-0 w-full h-full object-cover object-[center_22%] lg:object-[center_20%]"
          fetchPriority="high"
          loading="eager"
          decoding="sync"
        />
        <div className="absolute inset-0 hero-overlay" />
      </div>

      {/* Main Editorial Lockup */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-36 pb-16 lg:pt-44 lg:pb-20 w-full flex-1 flex items-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-2xl"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
            <span className="w-8 h-[1.5px] bg-accent" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.26em] text-accent">
              Brampton, Ontario · Worldwide Delivery
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.04] tracking-tight text-shadow-hero"
          >
            Engineered for{" "}
            <span className="text-gradient-gold">Champions.</span>
            <br />
            Built to Your Spec.
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 text-white/80 text-base sm:text-lg leading-relaxed max-w-xl text-shadow-hero"
          >
            Custom sublimated team uniforms, performance apparel, and precision-crafted patches—invoiced in Canada and delivered worldwide with tracked courier shipping.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="group btn-shimmer inline-flex items-center gap-2.5 bg-accent hover:bg-yellow-500 text-primary px-8 py-4 text-xs sm:text-sm uppercase tracking-[0.16em] font-extrabold transition-all duration-200"
            >
              Start Custom Order
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a
              href="#products"
              className="inline-flex items-center gap-2 px-8 py-4 text-xs sm:text-sm uppercase tracking-[0.16em] font-bold text-white border border-white/30 hover:border-accent hover:text-accent bg-black/30 backdrop-blur-sm transition-all duration-200"
            >
              Explore Catalog
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Architectural Bottom Metrics Strip */}
      <div className="relative z-10 border-t border-white/15 bg-primary/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {metrics.map((m) => (
            <div key={m.label} className="py-5 md:px-6 first:pl-0 last:pr-0">
              <div className="text-[10px] uppercase tracking-[0.22em] text-white/45 font-semibold">
                {m.label}
              </div>
              <div className="font-heading text-base sm:text-lg font-bold text-white mt-1">
                {m.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
