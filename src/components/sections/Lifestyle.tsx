import Reveal, { RevealGroup, RevealItem } from "@/components/ui/Reveal";

const areas = [
  {
    title: "Golden Mile Sophistication",
    text: "Palm-lined avenues between Marbella old town and Puerto Banús, home to five-star resorts and beachfront estates.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Sierra Blanca Privacy",
    text: "Gated hillside enclaves offering panoramic sea views, mature gardens, and discreet 24-hour security.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Puerto Banús Glamour",
    text: "Marina living steps from designer boutiques, Michelin-recognised dining, and the region's most exclusive nightlife.",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
  },
];

const Lifestyle = () => {
  return (
    <section className="relative bg-cream py-24 md:py-32">
      <div className="container-luxury">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <p className="eyebrow justify-center">Life on the Coast</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-display text-3xl text-foreground md:text-4xl">The Marbella lifestyle</h2>
          </Reveal>
        </div>

        <RevealGroup className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {areas.map((area) => (
            <RevealItem key={area.title} className="card-hover group relative overflow-hidden">
              <div className="relative h-96 overflow-hidden">
                <img
                  src={area.image}
                  alt={`${area.title} neighbourhood in Marbella`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform [transition-duration:1200ms] ease-luxury group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <h3 className="font-display text-xl text-off-white">{area.title}</h3>
                  <p className="mt-3 max-h-0 overflow-hidden text-sm leading-relaxed text-off-white/75 opacity-0 transition-all duration-500 group-hover:max-h-32 group-hover:opacity-100">
                    {area.text}
                  </p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
};

export default Lifestyle;
