import { Phone, MessageCircle, MapPin, Mail } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/917020667423?text=" +
  encodeURIComponent("Hello, I want inquiry about आरंभ अभ्यासिका study library.");

export const Footer = () => (
  <footer className="border-t border-white/10 mt-10">
    <div className="container-tight px-5 md:px-8 py-16">
      <div className="grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-xl bg-gradient-gold grid place-items-center font-display text-primary-foreground font-bold text-lg shadow-gold">आ</div>
            <div>
              <div className="font-display text-lg text-gold">आरंभ अभ्यासिका</div>
              <div className="text-xs text-muted-foreground tracking-wider uppercase">Premium Study Library</div>
            </div>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
            The most peaceful, premium and affordable study library in Balaji Nagar, Pune —
            built for serious students chasing real success.
          </p>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4 text-foreground">Quick Links</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#about" className="hover:text-gold transition">About Us</a></li>
            <li><a href="#facilities" className="hover:text-gold transition">Facilities</a></li>
            <li><a href="#pricing" className="hover:text-gold transition">Pricing</a></li>
            <li><a href="#gallery" className="hover:text-gold transition">Gallery</a></li>
            <li><a href="#inquiry" className="hover:text-gold transition">Book Seat</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4 text-foreground">Contact</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><a href="tel:+917020667423" className="flex items-start gap-2 hover:text-gold transition"><Phone className="w-4 h-4 mt-0.5 text-gold" /> +91 7020667423</a></li>
            <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 hover:text-gold transition"><MessageCircle className="w-4 h-4 mt-0.5 text-gold" /> WhatsApp Us</a></li>
            <li><a href="https://maps.app.goo.gl/Ljk35oQrxjq2ddSJ7" target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 hover:text-gold transition"><MapPin className="w-4 h-4 mt-0.5 text-gold shrink-0" /> Balaji Nagar, Pune 411043</a></li>
          </ul>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row gap-3 justify-between items-center text-xs text-muted-foreground">
        <div>© {new Date().getFullYear()} आरंभ अभ्यासिका. All rights reserved.</div>
        <div>Crafted with care for serious students of Pune.</div>
      </div>
    </div>
  </footer>
);
