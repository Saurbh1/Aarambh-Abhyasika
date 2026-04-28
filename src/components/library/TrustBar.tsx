import { useEffect, useRef, useState } from "react";
import { Users, IndianRupee, Sparkles, ShieldCheck } from "lucide-react";

const stats = [
  { icon: Users, value: 100, suffix: "+", label: "Happy Students" },
  { icon: IndianRupee, value: 1000, prefix: "₹", label: "Affordable Monthly Fees" },
  { icon: Sparkles, value: 100, suffix: "%", label: "Peaceful Atmosphere" },
  { icon: ShieldCheck, value: 24, suffix: "/7", label: "Safe & Secure" },
];

const Counter = ({ end, duration = 1800 }: { end: number; duration?: number }) => {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            setVal(Math.floor(p * end));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [end, duration]);

  return <span ref={ref}>{val.toLocaleString()}</span>;
};

export const TrustBar = () => (
  <section className="section-pad relative">
    <div className="container-tight">
      <div className="glass-strong rounded-3xl p-8 md:p-12 shadow-elegant">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center group">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gold/10 grid place-items-center group-hover:bg-gold/20 group-hover:scale-110 transition-all duration-500">
                <s.icon className="w-7 h-7 text-gold" />
              </div>
              <div className="font-display text-4xl md:text-5xl text-gold mb-1">
                {s.prefix}<Counter end={s.value} />{s.suffix}
              </div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
