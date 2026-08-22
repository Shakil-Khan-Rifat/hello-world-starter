import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { Diamond } from "lucide-react";

const FinalCTA = () => {
  return (
    <section className="relative overflow-hidden bg-charcoal py-24 text-center text-off-white md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-gold/10 blur-[140px]" />

      <div className="container-luxury relative flex flex-col items-center">
        <Reveal>
          <Diamond className="h-8 w-8 animate-spin-slow text-gold" strokeWidth={1} />
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-8 max-w-2xl font-display text-3xl leading-tight md:text-5xl">
            Let&rsquo;s build your perfect property experience
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-off-white/65 md:text-base">
            Share your brief with an estate director and receive a curated shortlist &mdash; including
            off-market properties &mdash; within 48 hours.
          </p>
        </Reveal>
        <Reveal delay={0.3} className="mt-10 flex flex-wrap items-center justify-center gap-5">
          <MagneticButton variant="gold">Enquire Now</MagneticButton>
          <MagneticButton variant="outline">+34 952 000 000</MagneticButton>
        </Reveal>
      </div>
    </section>
  );
};

export default FinalCTA;
