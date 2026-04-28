import { useEffect } from "react";
import { Navbar } from "@/components/library/Navbar";
import { Hero } from "@/components/library/Hero";
import { TrustBar } from "@/components/library/TrustBar";
import { About } from "@/components/library/About";
import { Facilities } from "@/components/library/Facilities";
import { Pricing } from "@/components/library/Pricing";
import { Gallery } from "@/components/library/Gallery";
import { WhyUs } from "@/components/library/WhyUs";
import { Reviews } from "@/components/library/Reviews";
import { InquiryForm } from "@/components/library/InquiryForm";
import { Location } from "@/components/library/Location";
import { FAQ } from "@/components/library/FAQ";
import { Footer } from "@/components/library/Footer";
import { WhatsAppFloat } from "@/components/library/WhatsAppFloat";

const Index = () => {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <TrustBar />
      <About />
      <Facilities />
      <Pricing />
      <Gallery />
      <WhyUs />
      <Reviews />
      <InquiryForm />
      <Location />
      <FAQ />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
};

export default Index;
