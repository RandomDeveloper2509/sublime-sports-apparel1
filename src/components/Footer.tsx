import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-[1.25fr_0.75fr_0.85fr_0.8fr_1.35fr] md:grid-cols-2 gap-10">
        {/* Brand Column */}
        <div>
          <a href="/" className="inline-block mb-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/newlogo3.png"
              alt="Sublime Sports Apparel"
              className="h-32 w-auto -my-4 object-contain"
            />
          </a>
          <p className="text-white/55 text-sm leading-relaxed max-w-xs">
            Premium sublimation printing, custom sportswear, and custom patches.
            Based in Brampton, Ontario, Canada, serving teams and businesses worldwide.
          </p>
          <div className="mt-6 pt-6 border-t border-white/10">
            <a
              href="/#contact"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-accent hover:text-yellow-300 transition-colors"
            >
              Start a Custom Order
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="font-heading font-bold text-xs uppercase tracking-[0.2em] text-white/40 mb-6">
            Navigation
          </h4>
          <ul className="space-y-3.5 text-white/70 text-sm">
            <li><a href="/" className="hover:text-accent transition-colors">Home</a></li>
            <li><a href="/#products" className="hover:text-accent transition-colors">Products</a></li>
            <li><a href="/#sublimation" className="hover:text-accent transition-colors">Sublimation</a></li>
            <li><a href="/#about" className="hover:text-accent transition-colors">About Us</a></li>
            <li><a href="/patches/embroidered" className="hover:text-accent transition-colors">Patches</a></li>
            <li><a href="/#contact" className="hover:text-accent transition-colors">Contact</a></li>
          </ul>
        </div>

        {/* Policies */}
        <div>
          <h4 className="font-heading font-bold text-xs uppercase tracking-[0.2em] text-white/40 mb-6">
            Policies
          </h4>
          <ul className="space-y-3.5 text-white/70 text-sm">
            <li><a href="/privacy-policy" className="hover:text-accent transition-colors">Privacy Policy</a></li>
            <li><a href="/terms-and-conditions" className="hover:text-accent transition-colors">Terms &amp; Conditions</a></li>
            <li><a href="/shipping-delivery-policy" className="hover:text-accent transition-colors">Shipping &amp; Delivery Policy</a></li>
            <li><a href="/return-refund-policy" className="hover:text-accent transition-colors">Return &amp; Refund Policy</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-heading font-bold text-xs uppercase tracking-[0.2em] text-white/40 mb-6">
            Capabilities
          </h4>
          <ul className="space-y-3.5 text-white/55 text-sm">
            <li>Sublimation Printing</li>
            <li>Custom Sportswear</li>
            <li>Embroidery &amp; Digitizing</li>
            <li>Screen Printing</li>
            <li>Custom Patches</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading font-bold text-xs uppercase tracking-[0.2em] text-white/40 mb-6">
            Contact Us
          </h4>
          <ul className="space-y-4 text-white/70 text-sm">
            <li className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-accent mt-1 flex-shrink-0" />
              <a
                href="mailto:sales@sublimesportsapparel.net"
                className="hover:text-accent transition-colors whitespace-nowrap"
              >
                sales@sublimesportsapparel.net
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-accent mt-1 flex-shrink-0" />
              <a href="tel:+17133671479" className="hover:text-accent transition-colors">
                (713) 367-1479
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-accent mt-1 flex-shrink-0" />
              <span>Brampton, Ontario, Canada</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-7 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs tracking-wide">
            © {new Date().getFullYear()} Sublime Sports Apparel · Brampton, Ontario, Canada
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-white/40 text-xs">
            <a href="/privacy-policy" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="/terms-and-conditions" className="hover:text-accent transition-colors">Terms &amp; Conditions</a>
            <a href="/shipping-delivery-policy" className="hover:text-accent transition-colors">Shipping &amp; Delivery Policy</a>
            <a href="/return-refund-policy" className="hover:text-accent transition-colors">Return &amp; Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
