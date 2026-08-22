import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { faqs } from "@/data/faqs";

const FAQItem = ({ q, a, isOpen, onClick }: { q: string; a: string; isOpen: boolean; onClick: () => void }) => (
  <div className="border-b border-border">
    <button
      onClick={onClick}
      className="flex w-full items-center justify-between gap-6 py-6 text-left"
      aria-expanded={isOpen}
    >
      <span className="font-display text-base text-foreground md:text-lg">{q}</span>
      <motion.span
        animate={{ rotate: isOpen ? 45 : 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold-dark"
      >
        <Plus className="h-4 w-4" />
      </motion.span>
    </button>
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden"
        >
          <p
            className="pb-6 text-sm leading-relaxed text-muted-foreground md:text-base"
            dangerouslySetInnerHTML={{ __html: a }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-cream py-24 md:py-32">
      <div className="container-luxury grid grid-cols-1 gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Reveal>
            <p className="eyebrow">Good to Know</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-display text-3xl text-foreground md:text-4xl">
              Frequently asked questions
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Everything international buyers ask us before purchasing in Marbella. For anything else, your
              estate director is one message away.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div>
            {faqs.map((faq, i) => (
              <FAQItem
                key={faq.q}
                q={faq.q}
                a={faq.a}
                isOpen={openIndex === i}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default FAQ;
