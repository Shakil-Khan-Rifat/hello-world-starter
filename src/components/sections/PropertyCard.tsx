import { motion } from "framer-motion";
import { ArrowUpRight, BedDouble, Bath, Ruler } from "lucide-react";
import type { Property } from "@/data/properties";

const PropertyCard = ({ property }: { property: Property }) => {
  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
      }}
      className="card-hover group relative flex flex-col overflow-hidden bg-card"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.image}
          alt={`${property.title} — luxury property for sale in ${property.location}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform [transition-duration:1200ms] ease-luxury group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {property.tag && (
          <span className="absolute left-4 top-4 bg-charcoal/85 px-3 py-1.5 text-[10px] uppercase tracking-widest2 text-gold-light backdrop-blur-sm">
            {property.tag}
          </span>
        )}

        <div className="absolute right-4 top-4 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-off-white/90 text-charcoal opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </div>

        <div className="absolute bottom-4 left-4 text-off-white opacity-0 transition-all duration-500 translate-y-2 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="text-xs uppercase tracking-widest2">View Property</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] uppercase tracking-widest2 text-gold-dark">{property.location}</p>
        <h3 className="gold-underline mt-2 font-display text-xl text-foreground">{property.title}</h3>

        <div className="mt-4 flex items-center gap-5 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <BedDouble className="h-3.5 w-3.5 text-gold-dark" /> {property.beds}
          </span>
          <span className="flex items-center gap-1.5">
            <Bath className="h-3.5 w-3.5 text-gold-dark" /> {property.baths}
          </span>
          <span className="flex items-center gap-1.5">
            <Ruler className="h-3.5 w-3.5 text-gold-dark" /> {property.area}
          </span>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
          <span className="font-display text-lg text-foreground">{property.price}</span>
          <a href="#" className="gold-underline text-[11px] uppercase tracking-widest2 text-gold-dark">
            Details
          </a>
        </div>
      </div>
    </motion.article>
  );
};

export default PropertyCard;
