import Reveal from "@/components/ui/Reveal";
import ParallaxImage from "@/components/ui/ParallaxImage";
import MagneticButton from "@/components/ui/MagneticButton";

const MarbellaIntro = () => {
  return (
    <section id="marbella" className="relative bg-background py-24 md:py-32">
      <div className="container-luxury grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <Reveal direction="left" className="relative">
          <div className="relative h-[420px] overflow-hidden rounded-sm shadow-2xl md:h-[560px]">
            <ParallaxImage
              src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=80"
              alt="Modern luxury villa exterior with palm trees under the Marbella sunset"
              wrapperClassName="h-full w-full"
            />
          </div>
          <div className="absolute -bottom-8 -right-6 hidden w-56 border border-gold/30 bg-charcoal p-6 shadow-2xl md:block">
            <p className="font-display text-3xl text-gold-light">16+</p>
            <p className="mt-1 text-[11px] uppercase tracking-widest2 text-off-white/60">
              Years curating Marbella&rsquo;s luxury market
            </p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow">Property For Sale in Marbella</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-display text-3xl leading-tight text-foreground md:text-4xl">
              Where Mediterranean glamour meets architectural excellence
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground md:text-base">
              For over sixteen years, The Amor Group has guided ambassadors, entrepreneurs, and private
              families to the finest addresses along Marbella&rsquo;s coastline. From contemporary villas on
              the Golden Mile to gated estates within La Zagaleta, our portfolio reflects an uncompromising
              standard of design, privacy, and investment quality.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
              Each property is hand-selected and independently appraised, giving international buyers
              complete confidence &mdash; backed by local legal partners and a concierge team available in
              six languages.
            </p>
          </Reveal>
          <Reveal delay={0.4} className="mt-10">
            <MagneticButton variant="dark">Discover Our Portfolio</MagneticButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default MarbellaIntro;
