import { motion } from "framer-motion";
import { MapPin, Search } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import Marquee from "@/components/ui/Marquee";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const headline = ["Exceptional Estates.", "Extraordinary Living."];

const press = [
  "ROBB REPORT",
  "MANSION GLOBAL",
  "ARCHITECTURAL DIGEST",
  "FORBES",
  "THE SPACES",
  "CASA & ESTILO",
];

const Hero = () => {
  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-charcoal">
      <div className="absolute inset-0">
        <motion.img
          src="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=2000&q=80"
          alt="Luxury villa with infinity pool overlooking the Mediterranean coast in Marbella"
          className="h-full w-full scale-100 object-cover"
          initial={{ scale: 1 }}
          animate={{ scale: 1.15 }}
          transition={{ duration: 18, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-charcoal/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-transparent to-charcoal/30" />
        <div className="noise-overlay" />
      </div>

      <div className="container-luxury relative flex flex-1 flex-col justify-center pt-32 pb-16 md:pt-40">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="eyebrow text-off-white"
        >
          Marbella &middot; Costa del Sol, Spain
        </motion.p>

        <h1 className="mt-6 max-w-4xl font-display text-4xl leading-[1.1] text-off-white sm:text-6xl md:text-7xl">
          {headline.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ delay: 0.4 + i * 0.15, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              >
                {i === 1 ? <span className="text-gradient-gold italic">{line}</span> : line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-off-white/75 md:text-lg"
        >
          The Amor Group curates Marbella&rsquo;s most coveted villas and residences &mdash;
          representing discerning buyers and sellers across the Golden Mile, Sierra Blanca, and Benahavís
          since 2009.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-10 flex flex-wrap items-center gap-5"
        >
          <MagneticButton variant="gold">Browse Properties</MagneticButton>
          <MagneticButton variant="outline" className="text-off-white">
            Book a Private Viewing
          </MagneticButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 grid w-full max-w-3xl grid-cols-1 gap-6 rounded-sm border border-off-white/10 bg-off-white/5 p-6 backdrop-blur-md sm:grid-cols-[1fr_1fr_auto] sm:items-end"
        >
          <label className="block text-left">
            <span className="text-[10px] uppercase tracking-widest2 text-gold-light">Location</span>
            <div className="mt-2 flex items-center gap-2 border-b border-off-white/20 pb-2 text-off-white">
              <MapPin className="h-4 w-4 text-gold" />
              <span className="text-sm">Marbella, Spain</span>
            </div>
          </label>
          <label className="block text-left">
            <span className="text-[10px] uppercase tracking-widest2 text-gold-light">Price Range</span>
            <div className="mt-2 border-b border-off-white/20 pb-2 text-sm text-off-white/80">
              €2M &mdash; €15M+
            </div>
          </label>
          <MagneticButton variant="gold" className="justify-self-start px-6 py-3.5 sm:justify-self-auto">
            <Search className="h-4 w-4" /> Search
          </MagneticButton>
        </motion.div>
      </div>

      <div className="relative border-t border-off-white/10 bg-charcoal/40 backdrop-blur-sm">
        <div className="container-luxury grid grid-cols-2 gap-8 py-8 text-off-white sm:grid-cols-4">
          {[
            { value: 350, suffix: "+", label: "Properties Sold" },
            { value: 1.8, suffix: "B", prefix: "€", decimals: 1, label: "In Transactions" },
            { value: 16, suffix: " yrs", label: "In Marbella" },
            { value: 98, suffix: "%", label: "Client Satisfaction" },
          ].map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                prefix={stat.prefix}
                decimals={stat.decimals}
                className="font-display text-2xl text-gold-light md:text-3xl"
              />
              <p className="mt-1 text-[11px] uppercase tracking-widest2 text-off-white/50">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative border-t border-off-white/10 bg-charcoal py-5">
        <Marquee>
          {press.map((p) => (
            <span key={p} className="text-xs font-medium tracking-[0.25em] text-off-white/35">
              {p}
            </span>
          ))}
        </Marquee>
      </div>

    </section>
  );
};

export default Hero;
