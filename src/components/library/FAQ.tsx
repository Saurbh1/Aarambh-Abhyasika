import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "What are the timings?", a: "We are open every single day from 7:00 AM to 10:30 PM — including Sundays and public holidays." },
  { q: "Is WiFi available?", a: "Yes, high-speed WiFi is included free with every plan, and charging points are available at every desk." },
  { q: "Are fixed seats available?", a: "Yes! Our Fixed Confirm Seat plan at ₹1100/month gives you a permanent reserved spot with personal storage." },
  { q: "Is the environment really silent?", a: "Absolutely. Silence is strictly enforced. Our students consistently say it's the most peaceful study space in Balaji Nagar." },
  { q: "What are the fees?", a: "Monthly Plan: ₹1000/month. Fixed Confirm Seat: ₹1100/month. No hidden charges, no security deposit surprises." },
  { q: "Is parking available?", a: "Yes, two-wheeler parking is available right outside the library. The location is also easily accessible by public transport." },
];

export const FAQ = () => (
  <section className="section-pad">
    <div className="container-tight max-w-3xl">
      <div className="text-center mb-12 reveal">
        <div className="text-xs tracking-widest uppercase text-gold mb-4">FAQ</div>
        <h2 className="font-display text-4xl md:text-5xl mb-4">
          Got <span className="text-gold">questions?</span>
        </h2>
        <p className="text-muted-foreground">Quick answers to what students ask us most.</p>
      </div>

      <Accordion type="single" collapsible className="space-y-3 reveal">
        {faqs.map((f, i) => (
          <AccordionItem
            key={i} value={`item-${i}`}
            className="glass rounded-2xl px-6 border border-white/10 data-[state=open]:border-gold/40 transition-colors"
          >
            <AccordionTrigger className="text-left font-medium hover:text-gold hover:no-underline py-5">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);
