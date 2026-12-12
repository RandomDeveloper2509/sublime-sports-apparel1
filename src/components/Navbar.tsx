"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/#products" },
  { name: "Sublimation", href: "/#sublimation" },
  { name: "About", href: "/#about" },
  { name: "Patches", href: "/patches/embroidered" },
  { name: "Contact", href: "/#contact" },
];

const patchTypes = [
  { name: "Embroidered Patches", href: "/patches/embroidered" },
  { name: "Sublimated Patches", href: "/patches/sublimated" },
  { name: "Woven Patches", href: "/patches/woven" },
  { name: "PVC / Rubber Patches", href: "/patches/pvc" },
  { name: "Leather Patches", href: "/patches/leather" },
  { name: "Chenille Patches", href: "/patches/chenille" },
];

const productTypes = [
  { name: "Baseball", href: "/products/baseball" },
  { name: "Basketball", href: "/products/basketball" },
  { name: "Soccer", href: "/products/soccer" },
  { name: "Football", href: "/products/football" },
  { name: "Ice Hockey", href: "/products/icehockey" },
  { name: "Athletic Apparel", href: "/products/athleticapparel" },
  { name: "Hoodies", href: "/products/sublimatedhoodies" },
  { name: "Sublimated T-Shirts & Polo", href: "/products/sublimatedtshirtpolo" },
  { name: "Wrestling Singlet", href: "/products/wrestlingsinglet" },
  { name: "Jackets", href: "/products/jackets" },
  { name: "Sweatshirts", href: "/products/sweatshirts" },
  { name: "Workwear", href: "/products/workwear" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<"products" | "patches" | null>(null);
  const [dropdownTimeout, setDropdownTimeout] = useState<NodeJS.Timeout | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  const openDropdown = (menu: "products" | "patches") => {
    if (dropdownTimeout) {
      clearTimeout(dropdownTimeout);
      setDropdownTimeout(null);
    }
    setActiveDropdown(menu);
  };

  const closeDropdown = () => {
    const timeout = setTimeout(() => setActiveDropdown(null), 140);
    setDropdownTimeout(timeout);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-primary/95 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_36px_rgba(0,0,0,0.35)]"
          : "bg-gradient-to-b from-primary/85 via-primary/45 to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="/" className="flex items-center focus:outline-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/newlogo3.png"
            alt="Sublime Sports Apparel"
            className="h-28 md:h-32 w-auto -my-6 object-contain"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
          {navLinks.map((link) => {
            if (link.name === "Products" || link.name === "Patches") {
              const key = link.name === "Products" ? "products" : "patches";
              const isOpen = activeDropdown === key;
              const items = key === "products" ? productTypes : patchTypes;

              return (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => openDropdown(key)}
                  onMouseLeave={closeDropdown}
                >
                  <button
                    type="button"
                    onClick={() => setActiveDropdown(isOpen ? null : key)}
                    className="text-[13px] uppercase tracking-[0.14em] text-white/85 hover:text-accent transition-colors duration-200 font-semibold flex items-center gap-1.5 py-2 cursor-pointer"
                  >
                    {link.name}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-accent" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.18 }}
                        className={`absolute top-full left-0 mt-2 bg-primary/98 backdrop-blur-xl border border-white/12 shadow-2xl overflow-hidden ${
                          key === "products" ? "w-[440px] p-4 grid grid-cols-2 gap-1" : "w-64 py-2"
                        }`}
                      >
                        {items.map((item) => (
                          <a
                            key={item.href}
                            href={item.href}
                            className="group flex items-center justify-between px-3.5 py-2.5 text-white/75 hover:text-accent hover:bg-white/[0.04] transition-colors text-xs tracking-wide font-medium"
                          >
                            <span>{item.name}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-accent" />
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <a
                key={link.name}
                href={link.href}
                className="text-[13px] uppercase tracking-[0.14em] text-white/85 hover:text-accent transition-colors duration-200 font-semibold relative group py-2"
              >
                {link.name}
                <span className="absolute bottom-1 left-0 w-0 h-[1.5px] bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="/#products"
            className="text-xs uppercase tracking-[0.14em] font-semibold text-white/85 hover:text-white border border-white/20 hover:border-white/50 px-5 py-2.5 transition-all duration-200"
          >
            Catalog
          </a>
          <a
            href="/#contact"
            className="group inline-flex items-center gap-2 bg-accent hover:bg-yellow-500 text-primary px-5 py-2.5 text-xs uppercase tracking-[0.14em] font-extrabold transition-all duration-200"
          >
            Get Quote
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="lg:hidden text-white p-2 -mr-2 cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-primary border-t border-white/10 max-h-[82vh] overflow-y-auto"
          >
            <div className="px-6 py-8 flex flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-white/90 hover:text-accent text-lg font-heading font-semibold tracking-wide border-b border-white/5 pb-3"
                >
                  {link.name}
                </a>
              ))}

              <div>
                <div className="text-accent text-[11px] font-bold tracking-[0.2em] uppercase mb-3">
                  Products
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {productTypes.map((product) => (
                    <a
                      key={product.href}
                      href={product.href}
                      onClick={() => setMobileOpen(false)}
                      className="text-white/70 hover:text-accent text-sm py-1.5"
                    >
                      {product.name}
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-accent text-[11px] font-bold tracking-[0.2em] uppercase mb-3">
                  Custom Patches
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {patchTypes.map((patch) => (
                    <a
                      key={patch.href}
                      href={patch.href}
                      onClick={() => setMobileOpen(false)}
                      className="text-white/70 hover:text-accent text-sm py-1.5"
                    >
                      {patch.name}
                    </a>
                  ))}
                </div>
              </div>

              <a
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="bg-accent text-primary px-6 py-4 text-center text-xs uppercase tracking-[0.18em] font-extrabold mt-2"
              >
                Request Free Quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hairline Scroll Progress */}
      <motion.div
        style={{ scaleX }}
        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent origin-left pointer-events-none"
      />
    </motion.header>
  );
}
