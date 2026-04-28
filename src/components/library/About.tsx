import { CheckCircle2 } from "lucide-react";
import gallery3 from "@/assets/gallery-3.jpg";

const points = [
  "Pin-drop quiet atmosphere designed for deep focus",
  "Ergonomic chairs and personal desk space for long hours",
  "Open 7 AM – 10:30 PM, every single day",
  "Uninterrupted power supply with full backup",
  "Disciplined, student-first culture",
];

export const About = () => (
  <section id="about" className="section-pad relative">
    <div className="container-tight grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      <div className="relative reveal">
        <div className="absolute -inset-4 bg-gradient-radial-gold rounded-3xl blur-2xl" />
        <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-elegant">
          <img
            src={gallery3}
            alt="Student studying at आरंभ अभ्यासिका library Balaji Nagar"
            className="w-full h-[500px] object-cover"
            loading="lazy"
            width={1024}
            height={1024}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        </div>

        <div className="absolute -bottom-6 -right-6 glass-strong rounded-2xl p-5 max-w-[220px] shadow-gold animate-float">
          <div className="text-3xl font-display text-gold">7AM–10:30PM</div>
          <div className="text-xs text-muted-foreground mt-1">Open every single day</div>
        </div>
      </div>

      <div className="reveal">
        <div className="text-xs tracking-widest uppercase text-gold mb-4">About आरंभ अभ्यासिका</div>
        <h2 className="font-display text-4xl md:text-5xl mb-6 leading-tight">
          A space built for students who are <span className="text-gold">serious about success.</span>
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed mb-8">
          आरंभ अभ्यासिका provides a peaceful, disciplined and distraction-free environment for
          students preparing for competitive exams and academic excellence. Located in the heart
          of Balaji Nagar, Pune — every detail is engineered for focus.
        </p>

        <ul className="space-y-3">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-gold mt-0.5 shrink-0" />
              <span className="text-foreground/90">{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);
