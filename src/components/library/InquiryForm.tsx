import { useState } from "react";
import { z } from "zod";
import { CheckCircle2, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(80),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  exam: z.string().min(1, "Please select an exam"),
  timing: z.string().min(1, "Please select preferred timing"),
});

const exams = ["UPSC", "MPSC", "NEET", "JEE", "SSC / Banking", "College Studies", "Other"];
const timings = ["Morning (7 AM – 12 PM)", "Afternoon (12 PM – 5 PM)", "Evening (5 PM – 10:30 PM)", "Full Day"];

export const InquiryForm = () => {
  const [data, setData] = useState({ name: "", phone: "", exam: "", timing: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(data);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.issues.forEach((i) => { errs[i.path[0] as string] = i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitting(true);

    // Simulate submit, then open WhatsApp with prefilled message
    await new Promise((r) => setTimeout(r, 800));

    const msg =
      `Hello, I want inquiry about आरंभ अभ्यासिका study library.\n\n` +
      `Name: ${data.name}\nPhone: ${data.phone}\nExam: ${data.exam}\nTiming: ${data.timing}`;
    const url = `https://wa.me/917020667423?text=${encodeURIComponent(msg)}`;

    setSubmitting(false);
    setSuccess(true);
    toast({ title: "Inquiry sent!", description: "Opening WhatsApp to confirm your seat." });
    window.open(url, "_blank", "noopener,noreferrer");
    setTimeout(() => { setSuccess(false); setData({ name: "", phone: "", exam: "", timing: "" }); }, 3500);
  };

  return (
    <section id="inquiry" className="section-pad relative">
      <div className="container-tight">
        <div className="grid lg:grid-cols-5 gap-10 items-center">
          <div className="lg:col-span-2 reveal">
            <div className="text-xs tracking-widest uppercase text-gold mb-4">Reserve Your Spot</div>
            <h2 className="font-display text-4xl md:text-5xl mb-5 leading-tight">
              Book your seat in <span className="text-gold">under 60 seconds.</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Fill the form — we'll instantly connect you on WhatsApp with seat availability,
              pricing details and a free walk-through of the library.
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-gold" /> Instant WhatsApp confirmation</li>
              <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-gold" /> No advance payment required</li>
              <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-gold" /> Free library tour</li>
            </ul>
          </div>

          <div className="lg:col-span-3 reveal">
            <div className="glass-strong rounded-3xl p-7 md:p-10 shadow-elegant relative overflow-hidden">
              <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-gold/10 blur-3xl" />

              {success ? (
                <div className="relative text-center py-12 animate-scale-in">
                  <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-gradient-gold grid place-items-center shadow-gold">
                    <CheckCircle2 className="w-10 h-10 text-primary-foreground" />
                  </div>
                  <h3 className="font-display text-2xl mb-2">Inquiry Sent!</h3>
                  <p className="text-muted-foreground">We've opened WhatsApp — send the message to confirm.</p>
                </div>
              ) : (
                <form onSubmit={submit} className="relative space-y-5">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name" value={data.name}
                      onChange={(e) => setData({ ...data, name: e.target.value })}
                      placeholder="Your name" maxLength={80}
                      className="mt-1.5 h-12 bg-background/50 border-white/10 focus-visible:border-gold"
                    />
                    {errors.name && <p className="text-destructive text-xs mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <Label htmlFor="phone">Mobile Number</Label>
                    <Input
                      id="phone" type="tel" value={data.phone}
                      onChange={(e) => setData({ ...data, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })}
                      placeholder="10-digit mobile number" maxLength={10}
                      className="mt-1.5 h-12 bg-background/50 border-white/10 focus-visible:border-gold"
                    />
                    {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone}</p>}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <Label>Exam Preparing For</Label>
                      <Select value={data.exam} onValueChange={(v) => setData({ ...data, exam: v })}>
                        <SelectTrigger className="mt-1.5 h-12 bg-background/50 border-white/10"><SelectValue placeholder="Select exam" /></SelectTrigger>
                        <SelectContent>{exams.map((e) => <SelectItem key={e} value={e}>{e}</SelectItem>)}</SelectContent>
                      </Select>
                      {errors.exam && <p className="text-destructive text-xs mt-1">{errors.exam}</p>}
                    </div>
                    <div>
                      <Label>Preferred Timing</Label>
                      <Select value={data.timing} onValueChange={(v) => setData({ ...data, timing: v })}>
                        <SelectTrigger className="mt-1.5 h-12 bg-background/50 border-white/10"><SelectValue placeholder="Select timing" /></SelectTrigger>
                        <SelectContent>{timings.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                      </Select>
                      {errors.timing && <p className="text-destructive text-xs mt-1">{errors.timing}</p>}
                    </div>
                  </div>

                  <Button type="submit" variant="gold" size="xl" className="w-full" disabled={submitting}>
                    {submitting ? <><Loader2 className="w-5 h-5 animate-spin" /> Sending...</> : <>Send Inquiry on WhatsApp <Send className="w-4 h-4" /></>}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    By submitting, you agree to be contacted via WhatsApp and call.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
