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
    <section id="how-ordering-works" className="py-24 md:py-28 bg-secondary border-t border-black/8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 pb-8 border-b border-black/10 gap-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-accent" />
              <span className="text-xs font-bold text-accent uppercase tracking-[0.24em]">
                Simple Process
              </span>
            </div>
            <h2 className="font-heading text-4xl md:text-5xl font-extrabold mt-4 text-primary tracking-tight">
              How Ordering Works
            </h2>
          </div>
          <p className="text-primary/60 text-sm md:text-base max-w-md">
            Transparent invoicing in USD with tracked worldwide delivery.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-black/10 bg-white">
          {steps.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="p-8 border-r border-b border-black/10 hover:bg-light-gray/60 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-11 h-11 bg-primary flex items-center justify-center">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <span className="font-heading text-2xl font-extrabold text-accent">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-primary mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-primary/70 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
