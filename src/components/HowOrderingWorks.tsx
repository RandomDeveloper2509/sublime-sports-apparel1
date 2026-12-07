"use client";
import { motion } from "framer-motion";
import { FileText, CheckCircle2, CreditCard, Truck } from "lucide-react";

const steps = [
  {
    icon: FileText,
    step: "01",
    title: "Request a Free Quote",
    desc: "Request a free quote and send your design.",
  },
  {
    icon: CheckCircle2,
    step: "02",
    title: "Approve Your Mockup",
    desc: "Approve your mockup.",
  },
  {
    icon: CreditCard,
    step: "03",
    title: "Secure Card Payment",
    desc: "Pay your invoice securely by card in USD.",
  },
  {
    icon: Truck,
    step: "04",
    title: "Tracked Delivery",
    desc: "We ship with tracking. Your card statement will show SUBLIME SPORTS.",
  },
];

export default function HowOrderingWorks() {
  return (
    <section id="how-ordering-works" className="py-24 md:py-28 bg-light-gray relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-accent uppercase tracking-[0.2em]"
          >
            Simple Process
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-heading text-4xl md:text-5xl font-extrabold mt-4 text-primary"
          >
            How Ordering Works
          </motion.h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="relative bg-white rounded-2xl p-8 border border-black/5 shadow-luxury hover:border-accent/40 transition-all duration-300 flex flex-col"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <span className="font-heading text-2xl font-extrabold text-accent/40">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-bold text-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-primary/70 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
