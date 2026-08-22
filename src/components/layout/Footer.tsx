import { Diamond, Facebook, Instagram, Linkedin, MapPin, Mail, Phone } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const columns = [
  {
    title: "Explore",
    links: ["Villas for Sale", "Apartments", "New Developments", "Off-Market Listings", "Sold Properties"],
  },
  {
    title: "Marbella",
    links: ["Golden Mile", "Sierra Blanca", "Puerto Banús", "Nueva Andalucía", "Benahavís"],
  },
  {
    title: "The Amor Group",
    links: ["About Us", "Buying Process", "Market Reports", "Careers", "Press"],
  },
];

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-charcoal pt-24 text-off-white/70">
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-gold/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-gold/10 blur-[120px]" />

      <div className="container-luxury relative grid grid-cols-1 gap-14 pb-16 md:grid-cols-2 lg:grid-cols-5">
        <Reveal className="lg:col-span-2" direction="up">
          <a href="#home" className="flex items-center gap-3">
            <Diamond className="h-6 w-6 text-gold" strokeWidth={1.25} />
            <span className="font-display text-xl tracking-[0.15em] text-off-white">THE AMOR GROUP</span>
          </a>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-off-white/60">
            An independent luxury real estate house representing Marbella&rsquo;s finest villas and
            residences since 2009. Discretion, curation, and results for discerning international buyers.
          </p>
          <div className="mt-8 flex items-center gap-4">
            {[Instagram, Facebook, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-off-white/15 text-off-white/70 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:text-gold"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </Reveal>

        {columns.map((col, idx) => (
          <Reveal key={col.title} delay={0.1 + idx * 0.08} direction="up">
            <h3 className="text-xs font-semibold uppercase tracking-widest2 text-gold-light">{col.title}</h3>
            <ul className="mt-6 space-y-3">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="gold-underline text-sm text-off-white/65 hover:text-off-white">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}

        <Reveal delay={0.3} direction="up">
          <h3 className="text-xs font-semibold uppercase tracking-widest2 text-gold-light">Contact</h3>
          <ul className="mt-6 space-y-4 text-sm text-off-white/65">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              Avenida Ramón y Cajal 12, 29601 Marbella, Spain
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-gold" />
              <a href="tel:+34952000000" className="hover:text-off-white">+34 952 000 000</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-gold" />
              <a href="mailto:enquiries@theamorgroup.com" className="hover:text-off-white">
                enquiries@theamorgroup.com
              </a>
            </li>
          </ul>
        </Reveal>
      </div>

      <div className="border-t border-off-white/10">
        <div className="container-luxury flex flex-col items-center justify-between gap-4 py-8 text-xs text-off-white/40 md:flex-row">
          <p>&copy; {new Date().getFullYear()} The Amor Group Real Estate S.L. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-off-white/70">Privacy Policy</a>
            <a href="#" className="hover:text-off-white/70">Terms of Use</a>
            <a href="#" className="hover:text-off-white/70">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
