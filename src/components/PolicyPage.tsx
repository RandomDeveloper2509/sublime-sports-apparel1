"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import {
  Shield,
  ShoppingBag,
  Clock,
  Truck,
  RotateCcw,
  FileText,
  AlertCircle,
  Mail,
  Phone,
  Globe,
  Lock,
  Eye,
  Cookie,
  Database,
  UserCheck,
  Users,
  RefreshCw,
  Scale,
  CheckCircle2,
  Package,
  MapPin,
  CreditCard,
  Palette,
  Ban,
  HelpCircle,
  Sparkles,
} from "lucide-react";

const iconMap = {
  shield: Shield,
  shoppingBag: ShoppingBag,
  clock: Clock,
  truck: Truck,
  rotateCcw: RotateCcw,
  fileText: FileText,
  alertCircle: AlertCircle,
  mail: Mail,
  phone: Phone,
  globe: Globe,
  lock: Lock,
  eye: Eye,
  cookie: Cookie,
  database: Database,
  userCheck: UserCheck,
  users: Users,
  refreshCw: RefreshCw,
  scale: Scale,
  checkCircle: CheckCircle2,
  package: Package,
  mapPin: MapPin,
  creditCard: CreditCard,
  palette: Palette,
  ban: Ban,
  helpCircle: HelpCircle,
  sparkles: Sparkles,
} as const;

export type PolicyIconName = keyof typeof iconMap;

export interface PolicyBlock {
  type: "paragraph" | "list";
  text?: string;
  items?: string[];
}

export interface PolicySection {
  title: string;
  icon: PolicyIconName;
  blocks: PolicyBlock[];
}

export interface PolicyPageProps {
  eyebrow: string;
  title: string;
  effectiveDate: string;
  intro: string[];
  sections: PolicySection[];
  contact: {
    intro: string;
    email: string;
    phone: string;
    location?: string;
    website: string;
    closingNote?: string[];
  };
}

export default function PolicyPage({
  eyebrow,
  title,
  effectiveDate,
  intro,
  sections,
  contact,
}: PolicyPageProps) {
  return (
    <main className="relative overflow-hidden bg-secondary min-h-screen">
      <Navbar />

      {/* Editorial Hero Header */}
      <section className="relative bg-primary bg-editorial-grid-dark text-white pt-36 pb-20 border-b border-white/10">
        <div className="relative max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-accent" />
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-accent">
                {eyebrow}
              </span>
            </div>

            <h1 className="font-heading text-4xl md:text-6xl font-extrabold text-white mt-5 mb-6 tracking-tight">
              {title}
            </h1>

            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 border border-white/15 bg-white/[0.04] mb-8">
              <span className="w-1.5 h-1.5 bg-accent" />
              <span className="text-xs uppercase tracking-[0.14em] text-white/80 font-semibold">
                Effective Date: {effectiveDate}
              </span>
            </div>

            <div className="max-w-3xl space-y-4 text-white/70 text-base md:text-lg leading-relaxed">
              {intro.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Policy Content */}
      <section className="py-20 bg-secondary">
        <div className="max-w-5xl mx-auto px-6">
          <div className="border-t border-l border-r border-black/10 bg-white">
            {sections.map((section, index) => {
              const Icon = iconMap[section.icon] || FileText;
              return (
                <motion.article
                  key={section.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.2) }}
                  className="p-7 md:p-10 border-b border-black/10"
                >
                  <div className="flex items-start gap-5">
                    <div className="w-11 h-11 bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h2 className="font-heading text-xl md:text-2xl font-bold text-primary mb-4">
                        {index + 1}. {section.title}
                      </h2>
                      <div className="space-y-3.5 text-primary/75 leading-relaxed text-[15px] md:text-base">
                        {section.blocks.map((block, bIdx) => {
                          if (block.type === "list" && block.items) {
                            return (
                              <ul key={bIdx} className="space-y-2.5 pl-1 my-3">
                                {block.items.map((item, iIdx) => (
                                  <li key={iIdx} className="flex items-start gap-3">
                                    <span className="w-1.5 h-1.5 bg-accent mt-2.5 flex-shrink-0" />
                                    <span className="text-primary/80">{item}</span>
                                  </li>
                                ))}
                              </ul>
                            );
                          }
                          return <p key={bIdx}>{block.text}</p>;
                        })}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Contact Card */}
          <div className="mt-10 bg-primary p-8 md:p-10 text-white border border-accent/30">
            <h2 className="font-heading text-2xl md:text-3xl font-bold mb-4 flex items-center gap-3">
              <Mail className="w-6 h-6 text-accent flex-shrink-0" />
              {sections.length + 1}. Contact Us
            </h2>
            <p className="text-white/75 mb-8 leading-relaxed">{contact.intro}</p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-3.5 p-4 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors"
              >
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] uppercase tracking-[0.18em] text-white/45 font-semibold">
                    Email
                  </div>
                  <div className="text-sm text-white/90 truncate">{contact.email}</div>
                </div>
              </a>

              <a
                href="tel:+17133671479"
                className="flex items-center gap-3.5 p-4 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors"
              >
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] uppercase tracking-[0.18em] text-white/45 font-semibold">
                    Phone
                  </div>
                  <div className="text-sm text-white/90">{contact.phone}</div>
                </div>
              </a>

              <div className="flex items-center gap-3.5 p-4 bg-white/[0.04] border border-white/10">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] uppercase tracking-[0.18em] text-white/45 font-semibold">
                    Business Location
                  </div>
                  <div className="text-sm text-white/90">
                    {contact.location || "Sublime Sports Apparel, Brampton, Ontario, Canada"}
                  </div>
                </div>
              </div>

              <a
                href={contact.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-4 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors"
              >
                <Globe className="w-5 h-5 text-accent flex-shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] uppercase tracking-[0.18em] text-white/45 font-semibold">
                    Website
                  </div>
                  <div className="text-sm text-white/90 truncate">
                    www.sublimesportsapparel.net
                  </div>
                </div>
              </a>
            </div>

            {contact.closingNote && contact.closingNote.length > 0 && (
              <div className="mt-8 pt-6 border-t border-white/10 space-y-2 text-sm text-white/60">
                {contact.closingNote.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
