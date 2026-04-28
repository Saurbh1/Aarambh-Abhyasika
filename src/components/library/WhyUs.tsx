import { Volume2, Wallet, Clock, MapPin, Trophy, Sparkles } from "lucide-react";

const reasons = [
  { icon: Volume2, title: "Truly Peaceful", desc: "We enforce silence so your focus is uninterrupted — every single hour." },
  { icon: Wallet, title: "Affordable Pricing", desc: "Premium quality at student-friendly fees starting just ₹1000/month." },
  { icon: Clock, title: "Long Study Hours", desc: "Open 15.5 hours daily, 7 AM – 10:30 PM. Study on your schedule." },
  { icon: MapPin, title: "Prime Location", desc: "Right in Balaji Nagar, Pune — easy to reach from anywhere." },
  { icon: Trophy, title: "Serious Study Culture", desc: "Surrounded by aspirants like you, raising the bar every day." },
  { icon: Sparkles, title: "Clean & Disciplined", desc: "Hygienic, organised and managed with care — every detail matters." },
];

export const WhyUs = () => (
  <section className="section-pad bg-gradient-to-b from-transparent via-navy-soft/30 to-transparent">
    <div className="container-tight">
      <div className="text-center mb-16 reveal">
        <div className="text-xs tracking-widest uppercase text-gold mb-4">Why Choose Us</div>
        <h2 className="font-display text-4xl md:text-5xl mb-4">
          The smartest students choose <span className="text-gold">आरंभ.</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {reasons.map((r, i) => (
          <div
            key={r.title}
            className="group relative p-7 rounded-2xl glass hover:border-gold/40 hover:bg-gold/5 transition-all duration-500 reveal"
            style={{ transitionDelay: `${i * 70}ms` }}
          >
            <div className="absolute top-0 right-0 font-display text-7xl text-gold/10 leading-none p-4">
              0{i + 1}
            </div>
            <r.icon className="w-8 h-8 text-gold mb-4" />
            <h3 className="font-display text-xl mb-2">{r.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
