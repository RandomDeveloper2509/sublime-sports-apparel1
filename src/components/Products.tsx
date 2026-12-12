"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type Category = "All" | "Team Sports" | "Apparel & Hoodies" | "Workwear";

const categories: Category[] = ["All", "Team Sports", "Apparel & Hoodies", "Workwear"];

const products: {
  title: string;
  desc: string;
  img: string;
  count: string;
  href: string;
  category: Exclude<Category, "All">;
}[] = [
  { title: "Baseball", desc: "Premium baseball uniforms and jerseys.", img: "/images/baseballcover1.jpeg", count: "55 Designs", href: "/products/baseball", category: "Team Sports" },
  { title: "Basketball", desc: "High-performance basketball kits.", img: "/images/basketballcover.jpeg", count: "50 Designs", href: "/products/basketball", category: "Team Sports" },
  { title: "Soccer", desc: "Professional soccer uniforms.", img: "/images/soccercover.jpeg", count: "50 Designs", href: "/products/soccer", category: "Team Sports" },
  { title: "Football", desc: "Custom football jerseys and gear.", img: "/images/newfootballcover.png", count: "50 Designs", href: "/products/football", category: "Team Sports" },
  { title: "Ice Hockey", desc: "Premium ice hockey uniforms and jerseys.", img: "/images/icehockeycover.jpeg", count: "40 Designs", href: "/products/icehockey", category: "Team Sports" },
  { title: "Athletic Apparel", desc: "Tennis, Cycling, Running, Swimming.", img: "/images/athleticapparelcover.jpeg", count: "32 Designs", href: "/products/athleticapparel", category: "Apparel & Hoodies" },
  { title: "Hoodies", desc: "Custom sublimated hoodies with vibrant designs.", img: "/images/hoodiescover.png", count: "36 Designs", href: "/products/sublimatedhoodies", category: "Apparel & Hoodies" },
  { title: "Sublimated T-Shirts & Polo", desc: "Premium sublimated t-shirts and polo shirts.", img: "/images/sublimatedthsirts&polocover.jpeg", count: "50 Designs", href: "/products/sublimatedtshirtpolo", category: "Apparel & Hoodies" },
  { title: "Wrestling Singlet", desc: "High-performance wrestling singlets for competition.", img: "/images/wrestlingsingletcover.jpeg", count: "28 Designs", href: "/products/wrestlingsinglet", category: "Team Sports" },
  { title: "Jackets", desc: "Premium custom jackets for teams and businesses.", img: "/images/jacketscover.png", count: "32 Designs", href: "/products/jackets", category: "Apparel & Hoodies" },
  { title: "Sweatshirts", desc: "High-quality custom sweatshirts and hoodies.", img: "/images/sweatshirtcover.png", count: "24 Designs", href: "/products/sweatshirts", category: "Apparel & Hoodies" },
  { title: "Workwear", desc: "Professional workwear for industrial and corporate use.", img: "/images/workwearcover.png", count: "28 Designs", href: "/products/workwear", category: "Workwear" },
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="py-24 md:py-32 bg-secondary bg-editorial-grid-light">
      <div className="max-w-7xl mx-auto px-6">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-10 gap-6 pb-8 border-b border-black/10">
          <div>
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-accent" />
              <span className="text-xs font-bold text-accent uppercase tracking-[0.24em]">
                Our Products
              </span>
            </div>
            <h2 className="font-heading text-4xl md:text-6xl font-extrabold mt-4 tracking-tight text-primary">
              Premium Gear for Every Sport
            </h2>
          </div>
          <p className="text-primary/60 text-base md:text-lg max-w-md font-playfair italic">
            From football to basketball, we manufacture high-performance apparel tailored to your team&apos;s exact needs.
          </p>
        </div>

        {/* Pricing Callout Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 bg-primary border border-accent/30 px-6 py-4 flex flex-col lg:flex-row items-center justify-between gap-4 text-center lg:text-left"
        >
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1 text-xs sm:text-sm font-semibold tracking-wider uppercase">
            <span className="text-accent font-extrabold">
              Pricing Starts at <span className="text-base">US$12</span>
            </span>
            <span className="hidden sm:inline text-white/25">|</span>
            <span className="text-white/80">
              Final price varies by design, quantity, fabric &amp; shipping.
            </span>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent hover:bg-yellow-500 text-primary text-xs font-extrabold uppercase tracking-[0.14em] transition-colors flex-shrink-0"
          >
            Contact Us for a Free Quote!
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Architectural Filter Tabs */}
        <div className="flex flex-wrap items-center gap-6 mb-12 border-b border-black/10">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative pb-3.5 text-xs uppercase tracking-[0.18em] font-bold transition-colors cursor-pointer ${
                  active ? "text-primary" : "text-primary/45 hover:text-primary"
                }`}
              >
                {cat}
                {active && (
                  <motion.span
                    layoutId="editorialProductTab"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {filtered.map((prod, i) => (
              <motion.a
                key={prod.title}
                layout
                href={prod.href}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, delay: Math.min(i * 0.03, 0.18) }}
                className="group block bg-white border border-black/10 hover:border-accent transition-all duration-300 shadow-sm hover:shadow-luxury"
              >
                <div className="relative h-76 overflow-hidden bg-light-gray">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={prod.img}
                    alt={prod.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 left-4 bg-primary/90 text-accent px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em]">
                    {prod.count}
                  </div>
                </div>

                <div className="p-6 flex items-start justify-between gap-4 border-t border-black/8">
                  <div className="min-w-0">
                    <h3 className="font-heading text-xl font-bold text-primary group-hover:text-accent transition-colors">
                      {prod.title}
                    </h3>
                    <p className="text-sm text-primary/60 mt-1.5 leading-relaxed">
                      {prod.desc}
                    </p>
                  </div>
                  <div className="w-10 h-10 border border-black/10 group-hover:bg-primary group-hover:border-primary flex items-center justify-center flex-shrink-0 transition-colors duration-200">
                    <ArrowUpRight className="w-4 h-4 text-primary/70 group-hover:text-accent transition-colors" />
                  </div>
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
