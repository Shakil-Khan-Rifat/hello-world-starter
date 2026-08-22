import Reveal, { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Sun, ShieldCheck, Plane, TrendingUp } from "lucide-react";

const reasons = [
  {
    icon: Sun,
    title: "320+ Days of Sunshine",
    text: "Marbella's microclimate delivers year-round outdoor living rare anywhere else in Europe.",
  },
  {
    icon: ShieldCheck,
    title: "Political & Economic Stability",
    text: "Spain's EU membership and mature legal system provide long-term security for foreign owners.",
  },
  {
    icon: Plane,
    title: "Global Connectivity",
    text: "Málaga International Airport connects to 130+ destinations, 40 minutes from the coast.",
  },
  {
    icon: TrendingUp,
    title: "Consistent Capital Growth",
    text: "Prime Marbella property values have risen every year since 2015, outperforming most of Europe.",
  },
];

const WhyBuy = () => {
  return (
    <section className="relative bg-cream py-24 md:py-32">
      <div className="container-luxury grid grid-cols-1 gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <Reveal>
            <p className="eyebrow">The Appeal</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-display text-3xl leading-tight text-foreground md:text-4xl">
              Why buy property in Marbella?
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground md:text-base">
              Marbella has evolved from a glamorous holiday destination into one of Europe&rsquo;s most
              resilient luxury property markets &mdash; prized for its lifestyle, connectivity, and
              consistent appreciation in value.
            </p>
          </Reveal>
        </div>

        <RevealGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {reasons.map((reason) => (
            <RevealItem
              key={reason.title}
              className="card-hover group bg-card p-8 shadow-sm ring-1 ring-border"
            >
              <reason.icon className="h-7 w-7 text-gold-dark transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110" strokeWidth={1.25} />
              <h3 className="mt-5 font-display text-lg text-foreground">{reason.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{reason.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
};

export default WhyBuy;
