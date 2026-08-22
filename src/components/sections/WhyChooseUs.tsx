import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import Reveal from "@/components/ui/Reveal";
import { Award, Globe2, HandCoins, Users } from "lucide-react";

const points = [
  {
    icon: Award,
    title: "16 Years of Trust",
    text: "A track record of over 350 successful transactions across Marbella's most prestigious enclaves.",
  },
  {
    icon: Globe2,
    title: "International Reach",
    text: "A multilingual team and global referral network spanning the UK, Scandinavia, and the Gulf.",
  },
  {
    icon: HandCoins,
    title: "Independent Advice",
    text: "We represent buyers and sellers with full transparency &mdash; no dual agency conflicts.",
  },
  {
    icon: Users,
    title: "Dedicated Estate Director",
    text: "One point of contact from first enquiry through to handover and beyond.",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="relative bg-background py-24 md:py-32">
      <div className="container-luxury">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <p className="eyebrow justify-center">Our Difference</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-display text-3xl text-foreground md:text-4xl">
              Why choose The Amor Group?
            </h2>
          </Reveal>
        </div>

        <RevealGroup className="mt-16 grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((point) => (
            <RevealItem key={point.title} className="group flex flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/30 transition-all duration-500 group-hover:border-gold group-hover:shadow-[0_0_30px_-6px_hsl(var(--gold)/0.6)]">
                <point.icon className="h-6 w-6 text-gold-dark" strokeWidth={1.25} />
              </div>
              <h3 className="mt-6 font-display text-lg text-foreground">{point.title}</h3>
              <p
                className="mt-3 text-sm leading-relaxed text-muted-foreground"
                dangerouslySetInnerHTML={{ __html: point.text }}
              />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
};

export default WhyChooseUs;
