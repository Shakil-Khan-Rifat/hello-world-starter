import Reveal, { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const drivers = [
  "Constrained coastal supply and strict height restrictions preserve long-term scarcity value.",
  "Growing demand from UK, Nordic, Benelux, and Middle Eastern buyers seeking a second EU residence.",
  "Golden Mile and La Zagaleta remain among the top three ultra-prime addresses in continental Europe.",
];

const stats = [
  { value: 5.8, decimals: 1, suffix: "B", prefix: "€", label: "Marbella luxury market size, 2025" },
  { value: 22, suffix: "%", label: "Growth in €5M+ sales since 2021" },
  { value: 61, suffix: "%", label: "Buyers purchasing as an investment" },
];

const MarketTrends = () => {
  return (
    <section className="relative overflow-hidden bg-charcoal py-24 text-off-white md:py-32">
      <div className="pointer-events-none absolute inset-0 opacity-40 [background:radial-gradient(circle_at_20%_20%,hsl(var(--gold)/0.15),transparent_45%),radial-gradient(circle_at_80%_70%,hsl(var(--gold)/0.12),transparent_50%)]" />

      <div className="container-luxury relative">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="eyebrow">Data & Insight</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 font-display text-3xl leading-tight md:text-4xl">
                Market trends &amp; investment potential
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-sm leading-relaxed text-off-white/65 md:text-base">
                Supply, price, and buyer preferences continue to favour long-term owners. Our research team
                tracks planning applications, transaction registries, and international demand signals
                across the Costa del Sol every quarter.
              </p>
            </Reveal>

            <ul className="mt-8 space-y-4">
              {drivers.map((d, i) => (
                <Reveal key={d} delay={0.3 + i * 0.1} y={20}>
                  <li className="flex items-start gap-4 text-sm leading-relaxed text-off-white/75">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {d}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          <RevealGroup className="grid grid-cols-1 gap-6 self-center sm:grid-cols-3 lg:grid-cols-1">
            {stats.map((stat) => (
              <RevealItem
                key={stat.label}
                className="border border-off-white/10 bg-off-white/5 p-8 backdrop-blur-sm transition-colors duration-500 hover:border-gold/40"
              >
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                  decimals={stat.decimals}
                  className="font-display text-4xl text-gold-light md:text-5xl"
                />
                <p className="mt-3 text-xs uppercase tracking-widest2 text-off-white/55">{stat.label}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
};

export default MarketTrends;
