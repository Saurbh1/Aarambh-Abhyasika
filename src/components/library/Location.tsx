import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

const MAP_URL = "https://maps.app.goo.gl/Ljk35oQrxjq2ddSJ7";

export const Location = () => (
  <section id="contact" className="section-pad">
    <div className="container-tight">
      <div className="text-center mb-12 reveal">
        <div className="text-xs tracking-widest uppercase text-gold mb-4">Visit Us</div>
        <h2 className="font-display text-4xl md:text-5xl mb-4">
          Find us in <span className="text-gold">Balaji Nagar, Pune</span>
        </h2>
        <p className="text-muted-foreground">Easy to reach. Easy to love. Walk in any day for a free tour.</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2 glass-strong rounded-3xl p-8 space-y-6 reveal">
          <div className="flex gap-4">
            <div className="w-11 h-11 rounded-xl bg-gold/10 grid place-items-center shrink-0"><MapPin className="w-5 h-5 text-gold" /></div>
            <div>
              <div className="text-xs tracking-wider uppercase text-muted-foreground mb-1">Address</div>
              <p className="text-foreground/90 leading-relaxed">
                114, Maharashtra State Highway,<br />
                Panchod, Balaji Nagar,<br />
                Pune, Maharashtra 411043
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-11 h-11 rounded-xl bg-gold/10 grid place-items-center shrink-0"><Phone className="w-5 h-5 text-gold" /></div>
            <div>
              <div className="text-xs tracking-wider uppercase text-muted-foreground mb-1">Call / WhatsApp</div>
              <a href="tel:+917020667423" className="text-foreground/90 hover:text-gold transition">+91 7020667423</a>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-11 h-11 rounded-xl bg-gold/10 grid place-items-center shrink-0"><Clock className="w-5 h-5 text-gold" /></div>
            <div>
              <div className="text-xs tracking-wider uppercase text-muted-foreground mb-1">Open Daily</div>
              <p className="text-foreground/90">7:00 AM – 10:30 PM</p>
            </div>
          </div>

          <Button asChild variant="gold" size="lg" className="w-full">
            <a href={MAP_URL} target="_blank" rel="noopener noreferrer">
              <Navigation className="w-4 h-4" /> Get Directions
            </a>
          </Button>
        </div>

        <div className="lg:col-span-3 rounded-3xl overflow-hidden border border-white/10 shadow-elegant min-h-[400px] reveal">
          <iframe
            title="आरंभ अभ्यासिका Location"
            src="https://www.google.com/maps?q=Balaji+Nagar+Panchod+Pune+411043&output=embed"
            width="100%" height="100%"
            className="w-full h-full min-h-[400px] grayscale-[30%]"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  </section>
);
