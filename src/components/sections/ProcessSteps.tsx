import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import Reveal from "@/components/ui/Reveal";

const steps = [
  {
    n: "01",
    title: "Select Your Property",
    text: "Your estate director curates a shortlist, including off-market opportunities, matched to your brief.",
  },
  {
    n: "02",
    title: "Private Viewings",
    text: "Fly-in itineraries, helicopter transfers, and flexible scheduling for a discreet, unhurried visit.",
  },
  {
    n: "03",
    title: "Offer & Negotiation",
    text: "We structure and negotiate your offer, drawing on comparable sales data across the coast.",
  },
  {
    n: "04",
    title: "Legal & Due Diligence",
    text: "Independent lawyers verify title, licences, and planning status before any funds move.",
  },
  {
    n: "05",
    title: "Private Purchase Contract",
    text: "Terms are formalised and a reservation deposit secures the property off-market.",
  },
  {
    n: "06",
    title: "Completion & Handover",
    text: "Notary signing, currency exchange, and key handover &mdash; coordinated end-to-end.",
  },
  {
    n: "07",
    title: "Ownership & Costs",
    text: "Guidance on NIE numbers, taxes, utilities, and property management from day one.",
  },
  {
    n: "08",
    title: "After-Sale Support",
    text: "Interior design, rental management, and concierge services remain on call year-round.",
  },
];

const ProcessSteps = () => {
  return (
    <section id="process" className="relative bg-background py-24 md:py-32">
      <div className="container-luxury">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <p className="eyebrow justify-center">How It Works</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-display text-3xl text-foreground md:text-4xl">
              A seamless path to ownership
            </h2>
          </Reveal>
        </div>

        <RevealGroup className="mt-16 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <RevealItem key={step.n} className="group relative">
              <span className="font-display text-5xl text-gold/25 transition-colors duration-500 group-hover:text-gold/60">
                {step.n}
              </span>
              <h3 className="mt-3 font-display text-lg text-foreground">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
};

export default ProcessSteps;
