"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PenTool, CheckCircle, Factory, Search, Truck } from "lucide-react";

const steps = [
  { icon: PenTool, title: "Design Consultation", desc: "We collaborate to bring your vision to life.", tag: "24–48h Mockup" },
  { icon: CheckCircle, title: "Sample Approval", desc: "Review digital or physical samples before bulk.", tag: "Client Sign-Off" },
  { icon: Factory, title: "Production", desc: "State-of-the-art sublimation and stitching begins.", tag: "2–5 Weeks" },
  { icon: Search, title: "Quality Inspection", desc: "Rigorous multi-point checks on every piece.", tag: "Zero-Defect QC" },
  { icon: Truck, title: "Worldwide Delivery", desc: "Fast, tracked shipping to your door.", tag: "5–10 Days Ship" },
];

export default function Manufacturing() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"],
  });
  const lineWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="manufacturing"
      ref={containerRef}
      className="py-24 md:py-32 bg-primary bg-editorial-grid-dark text-white overflow-hidden relative"
    >
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 pb-8 border-b border-white/10 gap-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-accent" />
              <span className="text-xs font-bold text-accent uppercase tracking-[0.24em]">
                The Process
              </span>
            </div>
            <h2 className="font-heading text-4xl md:text-6xl font-extrabold mt-4 tracking-tight">
              Our Manufacturing Journey
            </h2>
          </div>
          <p className="text-white/55 text-sm md:text-base max-w-sm">
            Five disciplined stages from initial concept to tracked global delivery.
          </p>
        </div>

        <div className="relative">
          {/* Scroll-linked Gold Progress Line — cleanly connects icon boxes */}
          <div className="hidden lg:block absolute top-7 left-7 right-7 h-[1px] bg-white/15 z-0">
            <motion.div style={{ width: lineWidth }} className="h-full bg-accent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6 relative z-10">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="group flex flex-col"
                >
                  {/* Icon Box sits cleanly on the line with solid bg-primary */}
                  <div className="mb-6 flex items-center">
                    <div className="relative w-14 h-14 bg-primary border border-accent/60 group-hover:border-accent group-hover:bg-accent flex items-center justify-center transition-colors duration-300">
                      <Icon className="w-5 h-5 text-accent group-hover:text-primary transition-colors duration-300" />
                    </div>
                  </div>

                  {/* Step Number + Tag aligned cleanly below */}
                  <div className="border-t border-white/10 pt-5">
                    <div className="flex items-center gap-2.5 mb-2.5">
                      <span className="font-heading text-xs font-extrabold text-white/35 tracking-[0.16em]">
                        0{i + 1}
                      </span>
                      <span className="w-3 h-[1px] bg-accent/50" />
                      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                        {step.tag}
                      </span>
                    </div>

                    <h3 className="font-heading font-bold text-lg text-white mb-2 group-hover:text-accent transition-colors duration-200">
                      {step.title}
                    </h3>
                    <p className="text-sm text-white/55 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
