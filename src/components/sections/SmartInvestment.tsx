import Reveal from "@/components/ui/Reveal";
import ParallaxImage from "@/components/ui/ParallaxImage";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const images = [
  "https://images.unsplash.com/photo-1600566752229-450a63e0aa76?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=80",
];

const metrics = [
  { value: 7.4, suffix: "%", decimals: 1, label: "Avg. annual price growth" },
  { value: 4.2, suffix: "%", decimals: 1, label: "Gross rental yield" },
  { value: 92, suffix: "%", label: "Occupancy, peak season" },
];

const SmartInvestment = () => {
  return (
    <section className="relative bg-background py-24 md:py-32">
      <div className="container-luxury">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="eyebrow justify-center">Investment Case</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-display text-3xl text-foreground md:text-4xl">
              Marbella real estate: a smart investment
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base">
              Limited coastal land, strict planning controls, and sustained international demand have made
              prime Marbella one of the most defensively positioned property markets in Southern Europe.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
          {images.map((src, i) => (
            <Reveal key={src} delay={i * 0.12} y={50}>
              <div className="h-64 overflow-hidden md:h-80">
                <ParallaxImage
                  src={src}
                  alt="Contemporary Marbella property investment showcase"
                  wrapperClassName="h-full w-full"
                  strength={40}
                />
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 divide-y divide-border border-y border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {metrics.map((m) => (
            <div key={m.label} className="flex flex-col items-center gap-2 py-8 text-center">
              <AnimatedCounter
                value={m.value}
                suffix={m.suffix}
                decimals={m.decimals}
                className="font-display text-4xl text-gold-dark"
              />
              <p className="text-xs uppercase tracking-widest2 text-muted-foreground">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SmartInvestment;
