import {
  VolumeX, Armchair, Monitor, Plug, Wifi, ShieldCheck,
  Droplets, Sparkles, Battery, Bath,
} from "lucide-react";

const items = [
  { icon: VolumeX, title: "Silent Study Zone", desc: "Pin-drop quiet, distraction-free." },
  { icon: Armchair, title: "Comfortable Chairs", desc: "Ergonomic seating for long hours." },
  { icon: Monitor, title: "Personal Desk Space", desc: "Your own dedicated study spot." },
  { icon: Plug, title: "Charging Points", desc: "At every desk, always ready." },
  { icon: Wifi, title: "High-Speed WiFi", desc: "Fast, stable, unlimited access." },
  { icon: ShieldCheck, title: "CCTV Security", desc: "24/7 monitored & secure." },
  { icon: Droplets, title: "Drinking Water", desc: "Clean RO water, on tap." },
  { icon: Sparkles, title: "Clean Environment", desc: "Sanitised daily for hygiene." },
  { icon: Battery, title: "Power Backup", desc: "Never lose a study minute." },
  { icon: Bath, title: "Washroom Facility", desc: "Clean & well-maintained." },
];

export const Facilities = () => (
  <section id="facilities" className="section-pad bg-gradient-to-b from-transparent via-navy-soft/30 to-transparent">
    <div className="container-tight">
      <div className="text-center mb-16 reveal">
        <div className="text-xs tracking-widest uppercase text-gold mb-4">World-class Facilities</div>
        <h2 className="font-display text-4xl md:text-5xl mb-4">Everything you need to <span className="text-gold">excel</span></h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Premium amenities thoughtfully curated so you can focus on what truly matters — your studies.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
        {items.map((item, i) => (
          <div
            key={item.title}
            className="group relative glass rounded-2xl p-6 hover:border-gold/40 hover:-translate-y-2 transition-all duration-500 reveal"
            style={{ transitionDelay: `${i * 50}ms` }}
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-gold grid place-items-center mb-4 shadow-gold group-hover:scale-110 transition-transform duration-500">
              <item.icon className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="font-display text-lg mb-1.5">{item.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
