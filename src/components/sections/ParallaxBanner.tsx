import { motion } from "framer-motion";
import ParallaxImage from "@/components/ui/ParallaxImage";

const ParallaxBanner = ({
  image,
  alt,
  eyebrow,
  title,
}: {
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
}) => {
  return (
    <section className="relative h-[55vh] min-h-[380px] overflow-hidden bg-charcoal">
      <ParallaxImage src={image} alt={alt} wrapperClassName="absolute inset-0 h-full w-full" strength={100} />
      <div className="absolute inset-0 bg-charcoal/55" />
      <div className="container-luxury relative flex h-full flex-col items-center justify-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="eyebrow justify-center text-off-white"
        >
          {eyebrow}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-5 max-w-3xl font-display text-3xl text-off-white md:text-5xl"
        >
          {title}
        </motion.h2>
      </div>
    </section>
  );
};

export default ParallaxBanner;
