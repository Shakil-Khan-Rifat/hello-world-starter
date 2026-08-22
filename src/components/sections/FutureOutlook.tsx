import Reveal from "@/components/ui/Reveal";
import ParallaxImage from "@/components/ui/ParallaxImage";

const FutureOutlook = () => {
  return (
    <section className="relative overflow-hidden bg-charcoal py-24 text-off-white md:py-32">
      <div className="absolute inset-0 opacity-25">
        <ParallaxImage
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2000&q=80"
          alt="Aerial view of Marbella coastline and marina at golden hour"
          wrapperClassName="h-full w-full"
          strength={60}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/85 to-charcoal/70" />

      <div className="container-luxury relative mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="eyebrow justify-center">Looking Ahead</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-5 font-display text-3xl leading-tight md:text-5xl">
            Marbella&rsquo;s future outlook
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 text-sm leading-relaxed text-off-white/70 md:text-base">
            Major infrastructure investment, a growing tech and finance community, and continued
            institutional interest point to sustained demand for prime Marbella real estate through 2030
            and beyond. New zoning around Marbella East and Benahavís is expected to unlock the next wave of
            branded residences.
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default FutureOutlook;
