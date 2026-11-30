"use client";

const highlights = [
  "FACTORY DIRECT",
  "FROM CONCEPT TO CREATION",
  "YOUR DESIGN. OUR PRODUCTION.",
  "QUALITY YOU CAN TRUST.",
  "FAST TURNAROUND.",
  "CUSTOM PATCHES.",
  "MAKE YOUR BRAND STAND OUT!",
];

export default function Trusted() {
  const doubled = [...highlights, ...highlights];

  return (
    <section className="py-10 bg-primary border-y border-white/10 overflow-hidden">
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-primary to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-primary to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee w-max items-center">
          {doubled.map((item, i) => (
            <div key={`${item}-${i}`} className="flex items-center">
              <span className="font-heading text-lg md:text-2xl font-extrabold tracking-[0.14em] text-white/75 hover:text-accent transition-colors duration-300 cursor-default px-8 md:px-10 whitespace-nowrap">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="w-2 h-2 rotate-45 bg-accent/80 flex-shrink-0"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
