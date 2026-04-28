import { useState } from "react";
import { X } from "lucide-react";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import hero from "@/assets/hero-library.jpg";

const images = [
  { src: hero, alt: "Premium reading hall", span: "md:col-span-2 md:row-span-2" },
  { src: g1, alt: "Personal desk seating area" },
  { src: g2, alt: "Comfortable study setup" },
  { src: g3, alt: "Focused student environment" },
  { src: g4, alt: "Library hallway lighting" },
];

export const Gallery = () => {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="gallery" className="section-pad">
      <div className="container-tight">
        <div className="text-center mb-16 reveal">
          <div className="text-xs tracking-widest uppercase text-gold mb-4">Gallery</div>
          <h2 className="font-display text-4xl md:text-5xl mb-4">
            Step inside <span className="text-gold">आरंभ अभ्यासिका</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A peek into the space that helps hundreds of students focus, succeed and grow.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[220px]">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setOpen(img.src)}
              className={`group relative rounded-2xl overflow-hidden border border-white/10 hover:border-gold/40 transition-all reveal ${img.span ?? ""}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
              <div className="absolute bottom-3 left-3 right-3 text-left text-sm text-foreground/90 opacity-0 group-hover:opacity-100 transition-opacity">
                {img.alt}
              </div>
            </button>
          ))}
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-md grid place-items-center p-4 animate-fade-in"
          onClick={() => setOpen(null)}
        >
          <button className="absolute top-6 right-6 p-2 glass rounded-full" aria-label="Close">
            <X className="w-6 h-6" />
          </button>
          <img src={open} alt="Library preview" className="max-w-full max-h-[90vh] rounded-2xl shadow-elegant animate-scale-in" />
        </div>
      )}
    </section>
  );
};
