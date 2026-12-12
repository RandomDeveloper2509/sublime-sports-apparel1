"use client";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const apparelItems = [
  "Jerseys & Team Uniforms",
  "T-Shirts & Polo Shirts",
  "Hoodies & Tracksuits",
  "Leggings & Cycling Wear",
];

const patchTypes = ["Embroidered", "Woven", "Sublimated", "PVC", "Chenille", "Leather"];

const intro =
  "At Sublime Sports Apparel, we specialize in manufacturing high-quality custom sublimated sports apparel and custom patches for teams, businesses, organizations and promotional events worldwide.";

const body = [
  "With years of industry experience, we produce custom apparel and patches designed for durability, comfort, and style — vibrant, long-lasting designs that won't crack, peel, or fade.",
  "Using advanced sublimation printing technology and premium materials, we deliver fully customized sportswear with superior comfort. Our range includes jerseys, team uniforms, T-shirts, polo shirts, hoodies, leggings, tracksuits, cycling wear, and more.",
  "Sublime Sports Apparel is based in Brampton, Ontario, Canada. Your order is sold and invoiced by Sublime Sports Apparel. Our products are made by our manufacturing partner in Karachi, Pakistan.",
  "We also manufacture embroidered, woven, sublimated, PVC, chenille, and leather patches, crafted with precision to meet your exact requirements.",
  "Our focus is simple: exceptional quality, competitive pricing, reliable service, and on-time delivery. From design to production, we work closely with our customers to bring their ideas to life.",
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 pb-8 border-b border-black/10">
          <div className="flex items-center gap-3">
            <span className="w-6 h-[1.5px] bg-accent" />
            <span className="text-xs font-bold text-accent uppercase tracking-[0.24em]">
              About Us
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold mt-4 leading-tight text-primary tracking-tight">
            Your Trusted Partner for Custom Sportswear &amp; Patches
          </h2>
        </div>

        {/* Magazine Split */}
        <div className="grid lg:grid-cols-[1.08fr_0.92fr] gap-10 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="border border-black/10 bg-secondary"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/about-patches.jpg"
              alt="Sublimated sports apparel and custom patches — leather, embroidered, PVC and team uniforms"
              className="w-full h-auto object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="px-5 py-3.5 border-t border-black/10 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-primary/55 font-semibold">
              <span>Sublime Sports Apparel · Brampton, ON</span>
              <span>Global Fulfillment</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="flex flex-col justify-center"
          >
            <p className="text-base md:text-lg text-primary leading-relaxed font-semibold">
              {intro}
            </p>
            <div className="mt-6 space-y-4">
              {body.map((text, i) => {
                const isCanadianStatement = text.includes("Brampton, Ontario, Canada");
                return (
                  <p
                    key={i}
                    className={
                      isCanadianStatement
                        ? "border-l-2 border-accent pl-5 py-1 text-sm md:text-[15px] leading-relaxed font-bold text-primary bg-secondary"
                        : "text-sm md:text-[15px] leading-relaxed text-primary/75"
                    }
                  >
                    {text}
                  </p>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Capabilities Matrix */}
        <div className="mt-14 grid sm:grid-cols-2 border border-black/10">
          <div className="p-7 md:p-9 border-b sm:border-b-0 sm:border-r border-black/10 bg-secondary">
            <h3 className="font-heading font-bold text-xs uppercase tracking-[0.2em] text-accent mb-5">
              Sportswear Range
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3">
              {apparelItems.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-primary text-sm font-medium">
                  <Check className="w-4 h-4 text-accent flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-7 md:p-9 bg-secondary">
            <h3 className="font-heading font-bold text-xs uppercase tracking-[0.2em] text-accent mb-5">
              Custom Patches
            </h3>
            <div className="flex flex-wrap gap-2">
              {patchTypes.map((type) => (
                <span
                  key={type}
                  className="px-3.5 py-1.5 bg-white text-primary text-xs font-semibold border border-black/10"
                >
                  {type}
                </span>
              ))}
            </div>
            <p className="mt-4 text-xs text-primary/65 leading-relaxed">
              Embroidered, woven, sublimated, PVC, chenille &amp; leather — made to your exact specs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
