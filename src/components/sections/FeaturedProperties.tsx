import { useState } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";
import PropertyCard from "./PropertyCard";
import { properties } from "@/data/properties";

const filters = ["All", "Villas", "Sea View", "New Developments", "Golf Front"];

const FeaturedProperties = () => {
  const [active, setActive] = useState("All");

  return (
    <section id="properties" className="relative bg-background py-24 md:py-32">
      <div className="container-luxury">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <p className="eyebrow justify-center">Exceptional Estates</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 max-w-2xl font-display text-3xl text-foreground md:text-5xl">
              A curated selection of Marbella&rsquo;s finest addresses
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 max-w-xl text-sm text-muted-foreground md:text-base">
              Every listing is personally vetted by our estate directors for architecture, location, and
              provenance &mdash; so you only view residences worthy of your time.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.25} className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`relative px-5 py-2.5 text-xs uppercase tracking-widest2 transition-colors duration-300 ${
                active === f
                  ? "bg-charcoal text-off-white"
                  : "border border-border text-muted-foreground hover:border-gold hover:text-gold-dark"
              }`}
            >
              {f}
            </button>
          ))}
          <button className="flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-widest2 text-muted-foreground hover:text-gold-dark">
            <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
          </button>
        </Reveal>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          transition={{ staggerChildren: 0.12 }}
          className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </motion.div>

        <Reveal delay={0.1} className="mt-16 flex flex-col items-center gap-6 text-center">
          <p className="text-xs text-muted-foreground">
            Showing 6 of 84 available residences &mdash; new listings added weekly
          </p>
          <MagneticButton variant="dark">View All Properties</MagneticButton>
        </Reveal>
      </div>
    </section>
  );
};

export default FeaturedProperties;
