"use client";
import { motion } from "framer-motion";
import {
  Shirt,
  Scissors,
  Layers,
  Flame,
  Wind,
  MousePointerClick,
  Award,
  Printer,
} from "lucide-react";

const services = [
  { icon: Wind, title: "Sublimation Printing", desc: "All-over, fade-resistant custom prints." },
  { icon: Shirt, title: "Custom Sportswear", desc: "End-to-end design and manufacturing." },
  { icon: Scissors, title: "Embroidery", desc: "Premium embroidery and stitching." },
  { icon: Layers, title: "Screen Printing", desc: "Vibrant prints for bulk orders." },
  { icon: Flame, title: "Heat Transfer", desc: "Detailed, high-resolution transfers." },
  { icon: MousePointerClick, title: "Digitizing Services", desc: "Artwork to embroidery files." },
  { icon: Award, title: "Custom Patches", desc: "Chenille, PVC, woven, leather." },
  { icon: Printer, title: "DTF Printing", desc: "Direct-to-film transfers with vibrant colors and excellent detail." },
];

export default function Services() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-10 mb-14 pb-8 border-b border-black/10 items-end">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-accent" />
              <span className="text-xs font-bold text-accent uppercase tracking-[0.24em]">
                Featured Services
              </span>
            </div>
            <h2 className="font-heading text-4xl md:text-6xl font-extrabold mt-4 tracking-tight text-primary">
              Comprehensive Apparel Solutions
            </h2>
          </div>
          <p className="text-primary/60 text-base leading-relaxed">
            From concept to final stitch, we provide everything you need to build a premium sportswear brand.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-black/10">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                className="group relative border-r border-b border-black/10 p-8 bg-white hover:bg-primary transition-colors duration-300"
              >
                <Icon className="w-8 h-8 text-accent mb-6 transition-transform duration-300 group-hover:scale-110" />
                <h3 className="font-heading text-lg font-bold mb-2 text-primary group-hover:text-white transition-colors duration-300">
                  {s.title}
                </h3>
                <p className="text-sm text-primary/55 group-hover:text-white/65 transition-colors duration-300 leading-relaxed">
                  {s.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
