import { motion } from "framer-motion";

const images = [
  {
    src: "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?auto=format&fit=crop&w=900&q=80",
    alt: "Infinity pool terrace overlooking the Marbella hillside",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=700&q=80",
    alt: "Sunlit modern living room with floor-to-ceiling glass doors",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=80",
    alt: "Minimalist villa kitchen with natural stone finishes",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=700&q=80",
    alt: "Private garden and pool area of a Marbella luxury villa at dusk",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=700&q=80",
    alt: "Elegant primary suite with panoramic sea views",
    span: "",
  },
];

const Gallery = () => {
  return (
    <section className="bg-charcoal py-2">
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:grid-rows-2">
        {images.map((img, i) => (
          <motion.div
            key={img.src}
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className={`group relative aspect-square overflow-hidden ${img.span}`}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform [transition-duration:1400ms] ease-luxury group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-charcoal/0 transition-colors duration-500 group-hover:bg-charcoal/20" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
