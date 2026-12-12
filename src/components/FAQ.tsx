"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  { q: "How long does production take?", a: "Custom patches take 2–3 weeks and custom apparel takes 3–5 weeks depending on order volume and complexity. Total delivery is typically 3–5 weeks from mockup approval. Rush orders are available upon request." },
  { q: "Do you ship worldwide?", a: "Yes. We ship to the United States, Canada and worldwide with tracked delivery. Production takes 2–3 weeks for patches and 3–5 weeks for apparel, and shipping usually takes 5–10 business days. Total delivery is typically 3–5 weeks from mockup approval." },
  { q: "Can I customize designs entirely?", a: "Absolutely. With our sublimation printing, you have 100% freedom over the design. You can provide your own artwork or have our team create a design based on your concepts." },
  { q: "What file formats do you accept?", a: "For sublimation and printing, we prefer vector files (AI, EPS, PDF) or high-resolution PNG/JPG. If you only have a sketch, our team can redraw it for you." },
  { q: "What is the minimum order quantity (MOQ)?", a: "Our standard MOQ is 10 pieces per design for apparel. Contact us for details on custom orders." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-14 pb-8 border-b border-black/10">
          <div className="flex items-center gap-3">
            <span className="w-6 h-[1.5px] bg-accent" />
            <span className="text-xs font-bold text-accent uppercase tracking-[0.24em]">FAQ</span>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold mt-4 text-primary tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="border-t border-black/10">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border-b border-black/10">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex justify-between items-center py-7 text-left gap-6 cursor-pointer group"
                >
                  <span className="font-heading font-bold text-lg md:text-xl text-primary group-hover:text-accent transition-colors">
                    {faq.q}
                  </span>
                  <Plus
                    className={`w-5 h-5 text-accent flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-7 text-primary/65 leading-relaxed text-base max-w-3xl">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
