import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Award, FlaskConical, HeartHandshake, ShieldCheck } from "lucide-react";
import { SectionHeader } from "../components/SectionHeader";

const values = [
  {
    icon: FlaskConical,
    title: "Pure Ingredients",
    description:
      "We source only the finest natural ingredients, free from harmful additives, synthetic preservatives, and artificial fragrances. Every drop is as nature intended.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Quality",
    description:
      "Each product undergoes rigorous third-party testing and quality checks before reaching your hands. Our standards exceed industry benchmarks.",
  },
  {
    icon: HeartHandshake,
    title: "Customer First",
    description:
      "Your satisfaction is our highest priority. From responsive support to hassle-free returns, we go the extra mile to earn and keep your trust.",
  },
];

const team = [
  {
    name: "Amara Johnson",
    role: "Founder & CEO",
    initials: "AJ",
    bio: "Passionate advocate for natural wellness with 12 years in sustainable product development.",
  },
  {
    name: "Ravi Mehta",
    role: "Head of Product",
    initials: "RM",
    bio: "Formulation chemist turned product visionary, ensuring every blend meets our purity standards.",
  },
  {
    name: "Sophia Clarke",
    role: "Customer Experience Lead",
    initials: "SC",
    bio: "Dedicated to making every PureEssence interaction seamless, warm, and memorable.",
  },
];

const stats = [
  { value: "10+", label: "Years of Expertise" },
  { value: "50K+", label: "Happy Customers" },
  { value: "100%", label: "Natural Ingredients" },
  { value: "30-Day", label: "Money Back Guarantee" },
];

export default function About() {
  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[oklch(var(--accent))]">
              Our Story
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
              About <span className="text-primary">Pure</span>
              <span className="text-[oklch(var(--accent))]">Essence</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Founded on a deep belief that nature provides the best care,
              PureEssence was born to make premium, ethically sourced oils and
              FMCG products accessible to every household — without compromise.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-primary/5 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-3xl font-bold text-primary">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-background py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Our Mission & Values"
            subtitle="Everything we do is guided by three core principles that shape how we source, formulate, and serve."
            accent
            className="mb-14"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="bg-card rounded-2xl p-8 border border-border shadow-subtle flex flex-col items-start gap-5 transition-smooth hover:-translate-y-1 hover:shadow-elevated"
                  data-ocid={`value-card-${value.title.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="bg-muted/30 border-y border-border py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[oklch(var(--accent))]">
                How We Started
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                A Commitment to Purity, From Day One
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                PureEssence was founded in 2014 when our founder, Amara Johnson,
                struggled to find oils and everyday essentials that were truly
                free from hidden chemicals. Frustrated by marketing labels that
                masked ingredient lists, she set out to create something
                different: a brand built on radical transparency.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Starting from a small kitchen in Green City, California, she
                partnered with ethical suppliers and formulation experts to
                craft products she would confidently use on her own family. Word
                spread quickly. Within two years, PureEssence had grown from a
                local favorite to a nationally recognized brand trusted by
                thousands of households.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, with over 50,000 satisfied customers and a growing lineup
                of premium oils, personal care, and household FMCG products, we
                remain rooted in the same values: pure ingredients, trusted
                quality, and genuine care for the people we serve.
              </p>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden bg-card border border-border shadow-elevated aspect-[4/3] flex items-center justify-center">
                <div className="text-center space-y-4 p-10">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                    <Award className="h-10 w-10 text-primary" />
                  </div>
                  <p className="font-display text-xl font-semibold text-foreground">
                    Certified Natural Products
                  </p>
                  <p className="text-sm text-muted-foreground">
                    All products are independently certified, cruelty-free, and
                    responsibly sourced.
                  </p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-[oklch(var(--accent))]/10 blur-2xl pointer-events-none" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full bg-primary/10 blur-2xl pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-background py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Meet Our Team"
            subtitle="The passionate people behind PureEssence who work every day to bring nature's best to your doorstep."
            accent
            className="mb-14"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-card rounded-2xl p-8 border border-border shadow-subtle text-center flex flex-col items-center gap-4 transition-smooth hover:-translate-y-1 hover:shadow-elevated"
                data-ocid={`team-card-${member.name.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div
                  className="w-20 h-20 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center"
                  aria-hidden="true"
                >
                  <span className="text-primary font-bold text-xl">
                    {member.initials}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-[oklch(var(--accent))] uppercase tracking-wide mt-0.5">
                    {member.role}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">
            Ready to Experience the Difference?
          </h2>
          <p className="text-primary-foreground/80 text-lg max-w-xl mx-auto">
            Explore our full range of pure, natural oils and FMCG products —
            crafted with care, delivered to your door.
          </p>
          <Link to="/shop" data-ocid="about-cta-shop">
            <Button
              size="lg"
              variant="secondary"
              className="mt-2 font-semibold px-8 shadow-elevated"
            >
              Shop Our Products
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
