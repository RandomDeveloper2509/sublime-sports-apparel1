"use client";
import { motion } from "framer-motion";
import { Gem, Clock, Globe, DollarSign, Users, Palette, Heart, ArrowUpRight } from "lucide-react";

const features = [
  { icon: Gem, title: "High Quality Materials", desc: "We source only the finest athletic fabrics built for durability." },
  { icon: Clock, title: "Fast Turnaround", desc: "Reliable 2–3 week patch and 3–5 week apparel production." },
  { icon: Globe, title: "Worldwide Shipping", desc: "Tracked global courier delivery to the US, Canada, and beyond." },
  { icon: DollarSign, title: "Affordable Pricing", desc: "Competitive B2B rates with zero middleman markups." },
  { icon: Users, title: "Experienced Team", desc: "15+ years of custom sportswear and patch expertise." },
  { icon: Palette, title: "Custom Designs", desc: "Full creative control over colors, cuts, logos, and numbering." },
  { icon: Heart, title: "100% Satisfaction", desc: "We don't stop until every piece meets your approved mockup." },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32 bg-light-gray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 pb-8 border-b border-black/10 gap-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-accent" />
              <span className="text-xs font-bold text-accent uppercase tracking-[0.24em]">
                Why Choose Us
              </span>
            </div>
            <h2 className="font-heading text-4xl md:text-6xl font-extrabold mt-4 tracking-tight text-primary">
              The Sublime Advantage
            </h2>
          </div>
          <p className="text-primary/60 text-base max-w-md font-playfair italic">
            Built for teams, clubs, and brands that refuse to compromise on fit, color accuracy, or delivery reliability.
          </p>
        </div>

        {/* Architectural Bento Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-black/10 bg-white">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                className="group p-8 border-r border-b border-black/10 hover:bg-secondary transition-colors duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-11 h-11 bg-primary flex items-center justify-center">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <span className="text-xs font-bold text-primary/25 font-heading">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-xl text-primary mb-2.5 group-hover:text-accent transition-colors">
                    {f.title}
                  </h3>
                  <p className="text-sm text-primary/60 leading-relaxed">{f.desc}</p>
                </div>
              </motion.div>
            );
          })}

          {/* Featured Dark CTA Cell */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.28 }}
            className="p-8 bg-primary text-white border-r border-b border-black/10 flex flex-col justify-between"
          >
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
                Next Step
              </span>
              <h3 className="font-heading font-bold text-2xl mt-3 mb-3">
                Ready to Start Your Order?
              </h3>
              <p className="text-sm text-white/60 leading-relaxed">
                Send your artwork or concept and receive a custom mockup &amp; quote within 24 hours.
              </p>
            </div>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center justify-between px-5 py-3.5 bg-accent hover:bg-yellow-500 text-primary text-xs font-extrabold uppercase tracking-[0.16em] transition-colors"
            >
              Get Free Quote
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
