import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Diamond } from "lucide-react";
import { cn } from "@/lib/utils";
import MagneticButton from "@/components/ui/MagneticButton";

const NAV_LINKS = [
  { label: "Properties", href: "#properties" },
  { label: "Marbella", href: "#marbella" },
  { label: "Buying Process", href: "#process" },
  { label: "Why Us", href: "#why-us" },
  { label: "FAQ", href: "#faq" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-charcoal/90 backdrop-blur-md shadow-[0_10px_40px_-15px_rgba(0,0,0,0.6)]"
          : "bg-gradient-to-b from-charcoal/60 to-transparent"
      )}
    >
      <nav className="container-luxury flex h-20 items-center justify-between md:h-24">
        <a href="#home" className="group flex items-center gap-3">
          <Diamond className="h-5 w-5 text-gold transition-transform duration-500 group-hover:rotate-180" strokeWidth={1.25} />
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg tracking-[0.15em] text-off-white md:text-xl">THE AMOR GROUP</span>
            <span className="mt-1 text-[10px] tracking-widest2 text-gold-light/80">MARBELLA · ESTATES</span>
          </span>
        </a>

        <div className="hidden items-center gap-10 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="gold-underline text-xs font-medium uppercase tracking-widest2 text-off-white/85 transition-colors hover:text-gold-light"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:block">
          <MagneticButton variant="gold" className="text-[11px]">
            Book a Viewing
          </MagneticButton>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="text-off-white lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden bg-charcoal lg:hidden"
          >
            <div className="container-luxury flex flex-col gap-6 py-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="text-sm uppercase tracking-widest2 text-off-white/90"
                >
                  {link.label}
                </motion.a>
              ))}
              <MagneticButton variant="gold" className="mt-2 w-fit text-[11px]">
                Book a Viewing
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
