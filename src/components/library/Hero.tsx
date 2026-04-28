import { Volume2, Armchair, Wifi, Clock, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-library.jpg";

const WHATSAPP_URL =
  "https://wa.me/917020667423?text=" +
  encodeURIComponent("Hello, I want inquiry about आरंभ अभ्यासिका study library.");

const features = [
  { icon: Volume2, label: "Pin-drop Silence" },
  { icon: Armchair, label: "Comfortable Seating" },
  { icon: Wifi, label: "High-Speed WiFi" },
  { icon: Clock, label: "15+ Hours Daily" },
];

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-20">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Premium study library interior in Balaji Nagar Pune"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
      </div>

      {/* Floating gold orbs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 rounded-full bg-gold/10 blur-3xl animate-float-slow" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 rounded-full bg-gold/5 blur-3xl animate-float" />

      <div className="container-tight relative z-10 w-full">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-gold" />
            <span className="text-xs md:text-sm tracking-wider uppercase text-muted-foreground">
              Now Open in Balaji Nagar, Pune
            </span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1.05] mb-6 animate-fade-up">
            Focus Better.
            <br />
            <span className="text-gold">Study Smarter.</span>
          </h1>

          <p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed animate-fade-up"
            style={{ animationDelay: "0.15s" }}
          >
            Premium silent study environment for serious students in Balaji Nagar, Pune.
            Designed for UPSC, MPSC, NEET, JEE & banking aspirants who refuse distraction.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 mb-16 animate-fade-up"
            style={{ animationDelay: "0.3s" }}
          >
            <Button asChild variant="gold" size="xl">
              <a href="#inquiry">
                Book Your Seat <ArrowRight className="w-5 h-5" />
              </a>
            </Button>
            <Button asChild variant="glass" size="xl">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                WhatsApp Inquiry
              </a>
            </Button>
          </div>

          {/* Floating feature cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {features.map((f, i) => (
              <div
                key={f.label}
                className="glass rounded-2xl p-4 md:p-5 hover:border-gold/40 hover:-translate-y-1 transition-all duration-500 animate-fade-up"
                style={{ animationDelay: `${0.45 + i * 0.1}s` }}
              >
                <div className="w-10 h-10 rounded-lg bg-gold/10 grid place-items-center mb-3">
                  <f.icon className="w-5 h-5 text-gold" />
                </div>
                <div className="text-sm md:text-base font-medium">{f.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: "1.2s" }}>
        <span className="text-xs text-muted-foreground tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  );
};
