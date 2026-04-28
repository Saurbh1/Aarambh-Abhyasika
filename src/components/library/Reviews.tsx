import { useEffect, useState, useMemo } from "react";
import { z } from "zod";
import { Star, Quote, Loader2, Send, Upload, ExternalLink, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const GOOGLE_REVIEW_URL = "https://search.google.com/local/writereview?placeid=ChIJ"; // generic fallback
const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/Ljk35oQrxjq2ddSJ7";

type Review = {
  id: string;
  name: string;
  rating: number;
  message: string;
  photo_url: string | null;
  created_at: string;
};

const schema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(80),
  rating: z.number().int().min(1, "Please choose a rating").max(5),
  message: z.string().trim().min(10, "Review must be at least 10 characters").max(1000),
});

const StarRow = ({ value, size = 16 }: { value: number; size?: number }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        style={{ width: size, height: size }}
        className={i < value ? "fill-gold text-gold" : "text-muted-foreground/30"}
      />
    ))}
  </div>
);

const RatingPicker = ({ value, onChange }: { value: number; onChange: (n: number) => void }) => {
  const [hover, setHover] = useState(0);
  const display = hover || value;
  return (
    <div className="flex gap-1.5" onMouseLeave={() => setHover(0)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onMouseEnter={() => setHover(n)}
          onClick={() => onChange(n)}
          className="transition-transform hover:scale-110"
          aria-label={`${n} star${n > 1 ? "s" : ""}`}
        >
          <Star className={`w-8 h-8 transition-colors ${n <= display ? "fill-gold text-gold" : "text-muted-foreground/30"}`} />
        </button>
      ))}
    </div>
  );
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export const Reviews = () => {
  const [reviews, setReviews] = useState<Review[] | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", rating: 0, message: "" });
  const [photo, setPhoto] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Initial load + realtime
  useEffect(() => {
    let active = true;
    (async () => {
      const { data, error } = await supabase
        .from("reviews")
        .select("id, name, rating, message, photo_url, created_at")
        .eq("approved", true)
        .order("created_at", { ascending: false });
      if (!active) return;
      if (error) {
        console.error(error);
        setReviews([]);
        return;
      }
      setReviews(data ?? []);
    })();

    const channel = supabase
      .channel("public:reviews")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "reviews" },
        (payload) => {
          const r = payload.new as Review & { approved: boolean };
          if (!r.approved) return;
          const { approved: _a, ...row } = r;
          setReviews((curr) => (curr ? [row, ...curr.filter((x) => x.id !== row.id)] : [row]));
        }
      )
      .on(
        "postgres_changes",
        { event: "DELETE", schema: "public", table: "reviews" },
        (payload) => {
          const id = (payload.old as { id: string }).id;
          setReviews((curr) => (curr ? curr.filter((x) => x.id !== id) : curr));
        }
      )
      .subscribe();

    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
  }, []);

  const stats = useMemo(() => {
    if (!reviews || reviews.length === 0) return { avg: 0, total: 0, breakdown: [0, 0, 0, 0, 0] };
    const total = reviews.length;
    const sum = reviews.reduce((a, r) => a + r.rating, 0);
    const breakdown = [5, 4, 3, 2, 1].map(
      (n) => reviews.filter((r) => r.rating === n).length
    );
    return { avg: sum / total, total, breakdown };
  }, [reviews]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.issues.forEach((i) => (errs[i.path[0] as string] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      let photo_url: string | null = null;
      if (photo) {
        if (photo.size > 3 * 1024 * 1024) throw new Error("Image must be under 3MB");
        const ext = photo.name.split(".").pop();
        const path = `${crypto.randomUUID()}.${ext}`;
        const { error: upErr } = await supabase.storage
          .from("review-photos")
          .upload(path, photo, { contentType: photo.type });
        if (upErr) throw upErr;
        photo_url = supabase.storage.from("review-photos").getPublicUrl(path).data.publicUrl;
      }

      const { error } = await supabase.from("reviews").insert({
        name: form.name.trim(),
        rating: form.rating,
        message: form.message.trim(),
        photo_url,
      });
      if (error) throw error;

      toast({ title: "Thank you!", description: "Your review has been posted." });
      setForm({ name: "", rating: 0, message: "" });
      setPhoto(null);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong";
      toast({ title: "Could not submit review", description: msg, variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="section-pad">
      <div className="container-tight">
        <div className="text-center mb-12 reveal">
          <div className="text-xs tracking-widest uppercase text-gold mb-4">Student Reviews</div>
          <h2 className="font-display text-4xl md:text-5xl mb-4">
            What real students <span className="text-gold">say about us</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Honest reviews from students of आरंभ अभ्यासिका. Share yours below — it helps us grow.
          </p>
        </div>

        {/* Rating Summary + Form */}
        <div className="grid lg:grid-cols-5 gap-6 mb-14">
          {/* Summary card */}
          <div className="lg:col-span-2 glass-strong rounded-3xl p-7 md:p-8 reveal">
            {stats.total > 0 ? (
              <>
                <div className="flex items-end gap-3 mb-2">
                  <div className="font-display text-6xl text-gold leading-none">
                    {stats.avg.toFixed(1)}
                  </div>
                  <div className="pb-2">
                    <StarRow value={Math.round(stats.avg)} size={18} />
                    <div className="text-xs text-muted-foreground mt-1">
                      {stats.total} review{stats.total > 1 ? "s" : ""}
                    </div>
                  </div>
                </div>
                <div className="space-y-2 mt-6">
                  {stats.breakdown.map((count, i) => {
                    const star = 5 - i;
                    const pct = stats.total > 0 ? (count / stats.total) * 100 : 0;
                    return (
                      <div key={star} className="flex items-center gap-3 text-sm">
                        <span className="w-3 text-muted-foreground">{star}</span>
                        <Star className="w-3.5 h-3.5 fill-gold text-gold" />
                        <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
                          <div
                            className="h-full bg-gradient-gold transition-all duration-1000"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="w-8 text-right text-muted-foreground">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="text-center py-6">
                <Sparkles className="w-10 h-10 text-gold mx-auto mb-3" />
                <h3 className="font-display text-xl mb-2">No reviews yet</h3>
                <p className="text-muted-foreground text-sm">
                  Be the first student to share your experience.
                </p>
              </div>
            )}

            <Button asChild variant="goldOutline" size="lg" className="w-full mt-8">
              <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer">
                Review Us on Google <ExternalLink className="w-4 h-4" />
              </a>
            </Button>
          </div>

          {/* Submit form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 glass-strong rounded-3xl p-7 md:p-8 space-y-5 reveal"
          >
            <div>
              <h3 className="font-display text-xl mb-1">Submit your review</h3>
              <p className="text-xs text-muted-foreground">Help future students discover our library.</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <Label htmlFor="rev-name">Full Name</Label>
                <Input
                  id="rev-name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  maxLength={80}
                  className="mt-1.5 h-11 bg-background/50 border-white/10 focus-visible:border-gold"
                />
                {errors.name && <p className="text-destructive text-xs mt-1">{errors.name}</p>}
              </div>
              <div>
                <Label>Profile Photo (optional)</Label>
                <label className="mt-1.5 flex items-center gap-2 h-11 px-3 rounded-md border border-white/10 bg-background/50 cursor-pointer hover:border-gold/50 transition">
                  <Upload className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground truncate">
                    {photo ? photo.name : "Choose image"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => setPhoto(e.target.files?.[0] ?? null)}
                  />
                </label>
              </div>
            </div>

            <div>
              <Label>Your Rating</Label>
              <div className="mt-2">
                <RatingPicker value={form.rating} onChange={(n) => setForm({ ...form, rating: n })} />
              </div>
              {errors.rating && <p className="text-destructive text-xs mt-1">{errors.rating}</p>}
            </div>

            <div>
              <Label htmlFor="rev-msg">Your Review</Label>
              <Textarea
                id="rev-msg"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell other students about your experience..."
                maxLength={1000}
                rows={4}
                className="mt-1.5 bg-background/50 border-white/10 focus-visible:border-gold resize-none"
              />
              <div className="flex justify-between mt-1">
                {errors.message ? (
                  <p className="text-destructive text-xs">{errors.message}</p>
                ) : <span />}
                <p className="text-xs text-muted-foreground">{form.message.length}/1000</p>
              </div>
            </div>

            <Button type="submit" variant="gold" size="lg" className="w-full" disabled={submitting}>
              {submitting ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Submitting...</>
              ) : (
                <>Post My Review <Send className="w-4 h-4" /></>
              )}
            </Button>
          </form>
        </div>

        {/* Reviews grid */}
        {reviews === null ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[0, 1, 2].map((i) => (
              <div key={i} className="glass rounded-2xl p-7 h-52 animate-pulse" />
            ))}
          </div>
        ) : reviews.length === 0 ? (
          <div className="text-center py-16 glass rounded-3xl reveal">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gold/10 grid place-items-center">
              <Quote className="w-8 h-8 text-gold" />
            </div>
            <h3 className="font-display text-2xl mb-2">Be the first to review</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              No reviews yet. Share your experience above and help other students.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {reviews.map((r, i) => {
              const recent =
                Date.now() - new Date(r.created_at).getTime() < 1000 * 60 * 60 * 24 * 14;
              return (
                <article
                  key={r.id}
                  className="relative glass rounded-2xl p-7 hover:border-gold/40 hover:-translate-y-1 transition-all duration-500 animate-scale-in"
                  style={{ animationDelay: `${(i % 6) * 60}ms` }}
                >
                  <Quote className="absolute top-5 right-5 w-9 h-9 text-gold/15" />
                  <div className="flex items-center justify-between mb-3">
                    <StarRow value={r.rating} size={15} />
                    {recent && (
                      <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-gold/15 text-gold">
                        New
                      </span>
                    )}
                  </div>
                  <p className="text-foreground/90 text-sm leading-relaxed mb-5 whitespace-pre-line">
                    "{r.message}"
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                    {r.photo_url ? (
                      <img
                        src={r.photo_url}
                        alt={r.name}
                        loading="lazy"
                        className="w-11 h-11 rounded-full object-cover border border-gold/30"
                      />
                    ) : (
                      <div className="w-11 h-11 rounded-full bg-gradient-gold grid place-items-center font-display text-primary-foreground font-bold">
                        {r.name.trim()[0]?.toUpperCase()}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-medium text-sm truncate">{r.name}</span>
                        <span title="Verified Student" className="text-gold text-xs">✓</span>
                      </div>
                      <div className="text-xs text-muted-foreground">{formatDate(r.created_at)}</div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
