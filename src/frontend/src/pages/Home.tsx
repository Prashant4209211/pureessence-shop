import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useActor } from "@caffeineai/core-infrastructure";
import { Link } from "@tanstack/react-router";
import {
  Award,
  ChevronRight,
  Leaf,
  ShieldCheck,
  Sparkles,
  Truck,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { createActor } from "../backend";
import {
  LoadingSpinner,
  ProductCardSkeleton,
} from "../components/LoadingSpinner";
import { ProductCard } from "../components/ProductCard";
import { SectionHeader } from "../components/SectionHeader";
import { useFeaturedProducts } from "../hooks/use-products";

// ---- Hero decorative SVG -----------------------------------------------
function NaturePattern() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="nature-pattern"
          x="0"
          y="0"
          width="80"
          height="80"
          patternUnits="userSpaceOnUse"
        >
          {/* leaf shape */}
          <path
            d="M40 10 C55 10 65 25 65 40 C65 55 55 70 40 70 C25 70 15 55 15 40 C15 25 25 10 40 10Z"
            fill="none"
            stroke="white"
            strokeWidth="1"
          />
          <line
            x1="40"
            y1="10"
            x2="40"
            y2="70"
            stroke="white"
            strokeWidth="0.8"
          />
          <line
            x1="30"
            y1="30"
            x2="50"
            y2="50"
            stroke="white"
            strokeWidth="0.5"
          />
          <line
            x1="25"
            y1="42"
            x2="55"
            y2="42"
            stroke="white"
            strokeWidth="0.5"
          />
          <line
            x1="30"
            y1="55"
            x2="50"
            y2="35"
            stroke="white"
            strokeWidth="0.5"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#nature-pattern)" />
    </svg>
  );
}

// ---- Why Choose Us data -------------------------------------------------
const reasons = [
  {
    icon: Leaf,
    title: "Pure Ingredients",
    desc: "Every product is crafted from 100% natural, carefully sourced ingredients with no harmful additives or preservatives.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Quality",
    desc: "Rigorously tested and certified, our products meet the highest quality standards for safety and efficacy.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    desc: "Same-day dispatch on all orders placed before 2pm. Free tracked shipping on orders over $50.",
  },
];

// ---- Features strip data ------------------------------------------------
const features = [
  { icon: Sparkles, label: "100% Natural" },
  { icon: Award, label: "Award-Winning Formulas" },
  { icon: Zap, label: "Fast Dispatch" },
  { icon: ShieldCheck, label: "Quality Certified" },
];

// ---- Newsletter ---------------------------------------------------------
function NewsletterSection() {
  const { actor } = useActor(createActor);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    if (!actor) {
      toast.error("Service unavailable, please try again.");
      return;
    }
    setLoading(true);
    try {
      await actor.subscribeNewsletter(email.trim());
      setSubscribed(true);
      toast.success("You're subscribed! Welcome to the PureEssence family.");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="py-20 bg-[oklch(var(--primary))]"
      aria-labelledby="newsletter-heading"
    >
      <div className="container mx-auto px-4 max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <Badge className="bg-white/20 text-white border-0 mb-4 text-xs tracking-widest uppercase">
            Stay Connected
          </Badge>
          <h2
            id="newsletter-heading"
            className="font-display text-3xl md:text-4xl font-bold text-white mb-3"
          >
            Get Exclusive Offers & Tips
          </h2>
          <p className="text-white/75 mb-8 text-base leading-relaxed">
            Subscribe to our newsletter for wellness tips, new product launches,
            and members-only discounts.
          </p>
          {subscribed ? (
            <div
              className="flex items-center justify-center gap-3 bg-white/15 rounded-2xl p-6 text-white font-semibold text-lg"
              data-ocid="newsletter-success"
            >
              <ShieldCheck className="h-6 w-6 text-green-300" />
              Thank you! You're on the list.
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-3"
              data-ocid="newsletter-form"
            >
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 bg-white/15 border-white/30 text-white placeholder:text-white/50 focus:border-white focus:ring-white/30 h-12 rounded-xl"
                data-ocid="newsletter-email-input"
                aria-label="Email address"
              />
              <Button
                type="submit"
                disabled={loading}
                className="bg-[oklch(var(--accent))] hover:bg-[oklch(var(--accent)/0.85)] text-white h-12 px-8 rounded-xl font-semibold transition-smooth shrink-0"
                data-ocid="newsletter-subscribe-btn"
              >
                {loading ? <LoadingSpinner size="sm" /> : "Subscribe Now"}
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

// ---- Main page component ------------------------------------------------
export default function HomePage() {
  const featuredRef = useRef<HTMLDivElement>(null);
  const { data: featured, isLoading } = useFeaturedProducts();

  const scrollToFeatured = () => {
    featuredRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden flex items-center min-h-[92vh]"
        aria-label="Hero"
      >
        {/* gradient background */}
        <div
          className="absolute inset-0 z-0"
          style={{
            background:
              "linear-gradient(135deg, var(--hero-from, hsl(220 60% 12%)) 0%, var(--hero-mid, hsl(220 55% 18%)) 40%, var(--hero-to, hsl(30 65% 28%)) 100%)",
          }}
        />

        {/* hero product image */}
        <div className="absolute inset-0 z-[1]">
          <img
            src="/assets/generated/hero-oils-products.dim_1200x700.jpg"
            alt="PureEssence natural oils and products"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.28_0.15_240/0.85)] via-[oklch(0.30_0.14_240/0.6)] to-transparent" />
        </div>

        {/* nature pattern overlay */}
        <div className="absolute inset-0 z-[2]">
          <NaturePattern />
        </div>

        {/* content */}
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <Badge className="bg-white/15 text-white border border-white/30 backdrop-blur-sm mb-5 text-xs tracking-widest uppercase px-4 py-1.5">
                Premium Oils & FMCG Products
              </Badge>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] text-white mb-4 tracking-tight">
                Pure.{" "}
                <span className="text-[oklch(0.82_0.16_40)]">Natural.</span>{" "}
                Trusted.
              </h1>
              <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-8 max-w-md">
                Discover PureEssence — premium cold-pressed oils and everyday
                essentials crafted from nature's finest ingredients for your
                family's wellbeing.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/shop">
                  <Button
                    size="lg"
                    className="bg-[oklch(var(--accent))] hover:bg-[oklch(0.45_0.18_25)] text-white font-semibold px-8 h-12 rounded-xl gap-2 transition-smooth shadow-elevated"
                    data-ocid="hero-shop-now-btn"
                  >
                    Shop Now <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={scrollToFeatured}
                  className="border-white/40 text-white bg-white/10 hover:bg-white/20 hover:text-white hover:border-white/60 backdrop-blur-sm font-semibold px-8 h-12 rounded-xl transition-smooth"
                  data-ocid="hero-browse-products-btn"
                >
                  Browse Products
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* scroll indicator */}
        <motion.button
          onClick={scrollToFeatured}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/60 hover:text-white transition-colors flex flex-col items-center gap-1 text-xs"
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.6 }}
          aria-label="Scroll to featured products"
        >
          <span className="text-[10px] tracking-widest uppercase">
            Discover
          </span>
          <ChevronRight className="h-4 w-4 rotate-90" />
        </motion.button>
      </section>

      {/* ── Features strip ──────────────────────────────────────────────── */}
      <section className="bg-[oklch(var(--card))] border-b border-border py-5 shadow-subtle">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            {features.map(({ icon: Icon, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="flex items-center gap-2 text-sm font-medium text-foreground"
              >
                <Icon
                  className="h-4 w-4 text-[oklch(var(--primary))]"
                  aria-hidden="true"
                />
                {label}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Promotional Banner ──────────────────────────────────────────── */}
      <section
        className="py-10 bg-gradient-to-r from-[oklch(var(--accent)/0.12)] via-[oklch(var(--secondary)/0.08)] to-[oklch(var(--accent)/0.12)]"
        aria-label="Promotions"
      >
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-10 text-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 bg-card rounded-2xl px-7 py-4 shadow-subtle border border-border"
              data-ocid="promo-free-delivery"
            >
              <Truck
                className="h-8 w-8 text-[oklch(var(--primary))] shrink-0"
                aria-hidden="true"
              />
              <div className="text-left">
                <p className="font-display font-bold text-foreground text-sm md:text-base">
                  Free Delivery
                </p>
                <p className="text-muted-foreground text-xs md:text-sm">
                  On orders over $50
                </p>
              </div>
            </motion.div>

            <div className="hidden sm:block h-10 w-px bg-border" />

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-3 bg-card rounded-2xl px-7 py-4 shadow-subtle border border-border"
              data-ocid="promo-first-order"
            >
              <Sparkles
                className="h-8 w-8 text-[oklch(var(--accent))] shrink-0"
                aria-hidden="true"
              />
              <div className="text-left">
                <p className="font-display font-bold text-foreground text-sm md:text-base">
                  Save 15% Today
                </p>
                <p className="text-muted-foreground text-xs md:text-sm">
                  On your first order
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Featured Products ────────────────────────────────────────────── */}
      <section
        ref={featuredRef}
        className="py-20 bg-background"
        aria-labelledby="featured-heading"
        data-ocid="featured-products-section"
      >
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SectionHeader
              title="Featured Products"
              subtitle="Handpicked bestsellers loved by thousands of happy customers worldwide."
              accent
              className="mb-12"
            />
          </motion.div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[0, 1, 2].map((i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : featured && featured.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.slice(0, 3).map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div
              className="text-center py-16 text-muted-foreground"
              data-ocid="featured-empty"
            >
              <Leaf className="h-12 w-12 mx-auto mb-3 opacity-40" />
              <p className="font-display font-semibold text-lg">
                Products coming soon
              </p>
              <p className="text-sm mt-1">
                Check back shortly — we're stocking up!
              </p>
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="mt-10 text-center"
          >
            <Link to="/shop">
              <Button
                size="lg"
                variant="outline"
                className="gap-2 border-primary/40 text-primary hover:bg-primary/5 font-semibold px-8 rounded-xl transition-smooth"
                data-ocid="view-all-products-btn"
              >
                View All Products <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Why Choose Us ────────────────────────────────────────────────── */}
      <section className="py-20 bg-muted/40" aria-labelledby="why-us-heading">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SectionHeader
              title="Why Choose PureEssence?"
              subtitle="We believe wellness starts with what you put in and on your body. Our promise to you is simple."
              accent
              className="mb-14"
            />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reasons.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="flex flex-col items-center text-center p-8 bg-card rounded-2xl border border-border shadow-subtle hover:shadow-elevated transition-smooth hover:border-primary/20 group"
                data-ocid={`why-us-card-${i}`}
              >
                <div className="w-14 h-14 rounded-2xl bg-[oklch(var(--primary)/0.1)] flex items-center justify-center mb-5 group-hover:bg-[oklch(var(--primary)/0.18)] transition-smooth">
                  <Icon
                    className="h-7 w-7 text-[oklch(var(--primary))]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display font-bold text-foreground text-lg mb-2">
                  {title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Newsletter ───────────────────────────────────────────────────── */}
      <NewsletterSection />
    </div>
  );
}
