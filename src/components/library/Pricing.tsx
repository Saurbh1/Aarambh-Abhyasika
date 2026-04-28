import { Check, Crown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Monthly Plan",
    price: 1000,
    tagline: "Perfect to get started",
    features: [
      "Daily access 7 AM – 10:30 PM",
      "Open seating in silent zone",
      "High-speed WiFi & charging point",
      "Drinking water & washroom",
      "CCTV-secured environment",
    ],
    cta: "Get Monthly Access",
    popular: false,
  },
  {
    name: "Fixed Confirm Seat",
    price: 1100,
    tagline: "Reserved exclusively for you",
    features: [
      "Your own permanent fixed seat",
      "Daily access 7 AM – 10:30 PM",
      "Personal storage & desk space",
      "High-speed WiFi & charging point",
      "Priority support & power backup",
      "Disciplined, distraction-free zone",
    ],
    cta: "Reserve My Seat",
    popular: true,
  },
];

export const Pricing = () => (
  <section id="pricing" className="section-pad">
    <div className="container-tight">
      <div className="text-center mb-16 reveal">
        <div className="text-xs tracking-widest uppercase text-gold mb-4">Transparent Pricing</div>
        <h2 className="font-display text-4xl md:text-5xl mb-4">
          Premium quality, <span className="text-gold">honest pricing.</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          No hidden fees. No surprises. Just the best study environment in Balaji Nagar at a price every student can afford.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
        {plans.map((p, i) => (
          <div
            key={p.name}
            className={`relative rounded-3xl p-8 md:p-10 transition-all duration-500 reveal hover:-translate-y-2 ${
              p.popular
                ? "bg-gradient-card border-2 border-gold shadow-gold"
                : "glass hover:border-gold/30"
            }`}
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            {p.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-gradient-gold text-primary-foreground text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full shadow-gold">
                <Crown className="w-3.5 h-3.5" /> Most Popular
              </div>
            )}

            <h3 className="font-display text-2xl mb-1">{p.name}</h3>
            <p className="text-sm text-muted-foreground mb-6">{p.tagline}</p>

            <div className="flex items-baseline gap-1 mb-8">
              <span className="text-5xl md:text-6xl font-display text-gold">₹{p.price}</span>
              <span className="text-muted-foreground">/month</span>
            </div>

            <ul className="space-y-3 mb-8">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm">
                  <div className={`w-5 h-5 rounded-full grid place-items-center shrink-0 mt-0.5 ${p.popular ? "bg-gold" : "bg-gold/20"}`}>
                    <Check className={`w-3 h-3 ${p.popular ? "text-primary-foreground" : "text-gold"}`} />
                  </div>
                  <span className="text-foreground/90">{f}</span>
                </li>
              ))}
            </ul>

            <Button asChild variant={p.popular ? "gold" : "goldOutline"} size="lg" className="w-full">
              <a href="#inquiry">
                {p.cta} <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
          </div>
        ))}
      </div>
    </div>
  </section>
);
