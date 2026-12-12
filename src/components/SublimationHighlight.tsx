"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Droplet, Wind, Palette, Layers, CheckCircle2 } from "lucide-react";

const benefits = [
  { icon: Palette, title: "Limitless Designs", desc: "All-over print capabilities with any color, pattern, or gradient." },
  { icon: Droplet, title: "Never Fades", desc: "Dye is infused directly into the fabric. No cracking or peeling." },
  { icon: Wind, title: "Highly Breathable", desc: "Moisture-wicking polyester keeps athletes cool and dry." },
  { icon: Layers, title: "Lightweight Feel", desc: "Zero added weight. The design becomes part of the fabric." },
];

const anatomySpecs = [
  {
    id: "ink",
    label: "Dye-Infused Ink",
    detail: "Heat-infused inks bond permanently with polyester fibers—zero cracking, peeling, or fading after 50+ washes.",
  },
  {
    id: "mesh",
    label: "Micro-Mesh Knit",
    detail: "160–220 GSM moisture-wicking athletic knit engineered for airflow and peak game-day comfort.",
  },
  {
    id: "seams",
    label: "Flatlock Seams",
    detail: "Chafe-free, high-tension stitching built to withstand intense athletic movement.",
  },
  {
    id: "crest",
    label: "Custom Crests",
    detail: "Optional embroidered, woven, or 3D PVC crests seamlessly integrated with your kit.",
  },
];

export default function SublimationHighlight() {
  const [activeSpec, setActiveSpec] = useState(anatomySpecs[0]);

  return (
    <section id="sublimation" className="py-24 md:py-32 bg-primary bg-editorial-grid-dark text-white relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-start">
        {/* Left Column */}
        <div>
          <div className="flex items-center gap-3">
            <span className="w-6 h-[1.5px] bg-accent" />
            <span className="text-xs font-bold text-accent uppercase tracking-[0.24em]">
              Our Specialty
            </span>
          </div>
          <h2 className="font-heading text-4xl md:text-6xl font-extrabold mt-4 leading-[1.08] tracking-tight">
            Professional <span className="text-gradient-gold">Sublimation</span> Printing
          </h2>
          <p className="mt-6 text-base md:text-lg text-white/65 leading-relaxed">
            Sublimation is the ultimate choice for custom sportswear. It allows for vibrant, permanent, all-over prints that won&apos;t fade, crack, or peel. Perfect for teams who want to stand out with unique, complex designs.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 border-t border-l border-white/10">
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="p-6 border-r border-b border-white/10 hover:bg-white/[0.03] transition-colors"
                >
                  <Icon className="w-5 h-5 text-accent mb-4" />
                  <h3 className="font-heading text-lg font-bold text-white">{b.title}</h3>
                  <p className="text-sm text-white/55 mt-2 leading-relaxed">{b.desc}</p>
                </div>
              );
            })}
          </div>

          <a
            href="#contact"
            className="group btn-shimmer inline-flex items-center gap-2.5 bg-accent hover:bg-yellow-500 text-primary px-8 py-4 text-xs uppercase tracking-[0.16em] font-extrabold mt-10 transition-colors"
          >
            Request Sublimation Quote
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Right Column: Editorial Machine + Interactive Kit Anatomy */}
        <div className="space-y-6">
          <div className="border border-white/12 bg-black overflow-hidden">
            <div className="relative h-64 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/sublimationprinting.jpeg"
                alt="Sublimation Printing Machine"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>
            <div className="p-5 border-t border-white/10 text-xs text-white/75 leading-relaxed">
              <span className="text-accent font-bold uppercase tracking-wider mr-2">
                How It Works:
              </span>
              Heat transfers dye directly into fabric fibers, creating permanent, vibrant designs that never crack or fade.
            </div>
          </div>

          <div className="border border-accent/30 bg-white/[0.02] p-6">
            <div className="flex items-center justify-between mb-5">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                Kit Engineering Breakdown
              </span>
              <span className="text-[11px] text-white/45">Select a layer</span>
            </div>

            <div className="grid sm:grid-cols-[0.9fr_1.1fr] gap-6 items-center">
              <div className="h-52 bg-black/50 border border-white/10 flex items-center justify-center p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/moving1.webp"
                  alt="Sublimated Jersey Breakdown"
                  loading="lazy"
                  decoding="async"
                  className="max-h-44 w-auto object-contain"
                />
              </div>

              <div>
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {anatomySpecs.map((spec) => {
                    const active = activeSpec.id === spec.id;
                    return (
                      <button
                        key={spec.id}
                        type="button"
                        onClick={() => setActiveSpec(spec)}
                        className={`px-3 py-2 text-left text-xs font-bold border transition-colors cursor-pointer ${
                          active
                            ? "bg-accent text-primary border-accent"
                            : "bg-transparent text-white/70 border-white/15 hover:border-white/40"
                        }`}
                      >
                        {spec.label}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSpec.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="p-4 border border-white/10 bg-black/40"
                  >
                    <div className="flex items-center gap-2 text-accent font-heading font-bold text-xs uppercase tracking-wider">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {activeSpec.label}
                    </div>
                    <p className="text-xs text-white/70 mt-2 leading-relaxed">
                      {activeSpec.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-white/10 text-xs text-white/70 leading-relaxed">
              <span className="text-accent font-bold">Direct Manufacturing Value: </span>
              Skip the middlemen and hidden fees for pro-grade gear designed your way. Request a free quote today for factory-direct pricing.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
