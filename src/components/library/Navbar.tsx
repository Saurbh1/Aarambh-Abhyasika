import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#about", label: "About" },
  { href: "#facilities", label: "Facilities" },
  { href: "#pricing", label: "Pricing" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div
        className={`container-tight transition-all duration-500 ${
          scrolled
            ? "glass-strong rounded-2xl px-5 py-2.5 shadow-elegant"
            : "px-5 py-3"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-gold grid place-items-center font-display text-primary-foreground font-bold text-lg shadow-gold">
              आ
            </div>
            <div className="leading-tight">
              <div className="font-display text-base md:text-lg text-gold">आरंभ अभ्यासिका</div>
              <div className="text-[10px] md:text-xs text-muted-foreground tracking-wider uppercase">
                Premium Study Library
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-muted-foreground hover:text-gold transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-px after:bg-gold after:transition-all hover:after:w-full"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a href="tel:+917020667423" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-gold transition">
              <Phone className="w-4 h-4" /> 7020667423
            </a>
            <Button asChild variant="gold" size="sm">
              <a href="#inquiry">Book Seat</a>
            </Button>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 text-foreground"
            aria-label="Menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden mt-3 pt-3 border-t border-white/10 flex flex-col gap-3 animate-fade-in">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm py-2 text-muted-foreground hover:text-gold"
              >
                {l.label}
              </a>
            ))}
            <Button asChild variant="gold" size="sm" className="w-full">
              <a href="#inquiry" onClick={() => setOpen(false)}>Book Your Seat</a>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
};
