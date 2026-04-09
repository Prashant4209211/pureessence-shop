import { c as createLucideIcon, j as jsxRuntimeExports, L as Link, a as Button } from "./index-BI22SEds.js";
import { S as SectionHeader } from "./SectionHeader-DU39qiiM.js";
import { S as ShieldCheck, A as Award } from "./shield-check-BtmOFm-R.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",
      key: "18mbvz"
    }
  ],
  ["path", { d: "M6.453 15h11.094", key: "3shlmq" }],
  ["path", { d: "M8.5 2h7", key: "csnxdl" }]
];
const FlaskConical = createLucideIcon("flask-conical", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
      key: "c3ymky"
    }
  ],
  [
    "path",
    {
      d: "M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66",
      key: "4oyue0"
    }
  ],
  ["path", { d: "m18 15-2-2", key: "60u0ii" }],
  ["path", { d: "m15 18-2-2", key: "6p76be" }]
];
const HeartHandshake = createLucideIcon("heart-handshake", __iconNode);
const values = [
  {
    icon: FlaskConical,
    title: "Pure Ingredients",
    description: "We source only the finest natural ingredients, free from harmful additives, synthetic preservatives, and artificial fragrances. Every drop is as nature intended."
  },
  {
    icon: ShieldCheck,
    title: "Trusted Quality",
    description: "Each product undergoes rigorous third-party testing and quality checks before reaching your hands. Our standards exceed industry benchmarks."
  },
  {
    icon: HeartHandshake,
    title: "Customer First",
    description: "Your satisfaction is our highest priority. From responsive support to hassle-free returns, we go the extra mile to earn and keep your trust."
  }
];
const team = [
  {
    name: "Amara Johnson",
    role: "Founder & CEO",
    initials: "AJ",
    bio: "Passionate advocate for natural wellness with 12 years in sustainable product development."
  },
  {
    name: "Ravi Mehta",
    role: "Head of Product",
    initials: "RM",
    bio: "Formulation chemist turned product visionary, ensuring every blend meets our purity standards."
  },
  {
    name: "Sophia Clarke",
    role: "Customer Experience Lead",
    initials: "SC",
    bio: "Dedicated to making every PureEssence interaction seamless, warm, and memorable."
  }
];
const stats = [
  { value: "10+", label: "Years of Expertise" },
  { value: "50K+", label: "Happy Customers" },
  { value: "100%", label: "Natural Ingredients" },
  { value: "30-Day", label: "Money Back Guarantee" }
];
function About() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto text-center space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block text-xs font-semibold tracking-widest uppercase text-[oklch(var(--accent))]", children: "Our Story" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground", children: [
        "About ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Pure" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[oklch(var(--accent))]", children: "Essence" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg md:text-xl text-muted-foreground leading-relaxed", children: "Founded on a deep belief that nature provides the best care, PureEssence was born to make premium, ethically sourced oils and FMCG products accessible to every household — without compromise." })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-primary/5 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-8", children: stats.map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-3xl font-bold text-primary", children: stat.value }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground mt-1", children: stat.label })
    ] }, stat.label)) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-20 md:py-28", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Our Mission & Values",
          subtitle: "Everything we do is guided by three core principles that shape how we source, formulate, and serve.",
          accent: true,
          className: "mb-14"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8", children: values.map((value) => {
        const Icon = value.icon;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card rounded-2xl p-8 border border-border shadow-subtle flex flex-col items-start gap-5 transition-smooth hover:-translate-y-1 hover:shadow-elevated",
            "data-ocid": `value-card-${value.title.toLowerCase().replace(/\s+/g, "-")}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-6 w-6 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold text-foreground mb-2", children: value.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: value.description })
              ] })
            ]
          },
          value.title
        );
      }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 border-y border-border py-20 md:py-28", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-16 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block text-xs font-semibold tracking-widest uppercase text-[oklch(var(--accent))]", children: "How We Started" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold tracking-tight text-foreground", children: "A Commitment to Purity, From Day One" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed", children: "PureEssence was founded in 2014 when our founder, Amara Johnson, struggled to find oils and everyday essentials that were truly free from hidden chemicals. Frustrated by marketing labels that masked ingredient lists, she set out to create something different: a brand built on radical transparency." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed", children: "Starting from a small kitchen in Green City, California, she partnered with ethical suppliers and formulation experts to craft products she would confidently use on her own family. Word spread quickly. Within two years, PureEssence had grown from a local favorite to a nationally recognized brand trusted by thousands of households." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed", children: "Today, with over 50,000 satisfied customers and a growing lineup of premium oils, personal care, and household FMCG products, we remain rooted in the same values: pure ingredients, trusted quality, and genuine care for the people we serve." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl overflow-hidden bg-card border border-border shadow-elevated aspect-[4/3] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-4 p-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "h-10 w-10 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl font-semibold text-foreground", children: "Certified Natural Products" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "All products are independently certified, cruelty-free, and responsibly sourced." })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-4 -right-4 w-24 h-24 rounded-full bg-[oklch(var(--accent))]/10 blur-2xl pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-4 -left-4 w-32 h-32 rounded-full bg-primary/10 blur-2xl pointer-events-none" })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-20 md:py-28", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Meet Our Team",
          subtitle: "The passionate people behind PureEssence who work every day to bring nature's best to your doorstep.",
          accent: true,
          className: "mb-14"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto", children: team.map((member) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-2xl p-8 border border-border shadow-subtle text-center flex flex-col items-center gap-4 transition-smooth hover:-translate-y-1 hover:shadow-elevated",
          "data-ocid": `team-card-${member.name.toLowerCase().replace(/\s+/g, "-")}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-20 h-20 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center",
                "aria-hidden": "true",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-bold text-xl", children: member.initials })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold text-foreground", children: member.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-[oklch(var(--accent))] uppercase tracking-wide mt-0.5", children: member.role }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-2 leading-relaxed", children: member.bio })
            ] })
          ]
        },
        member.name
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-primary py-20 md:py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-primary-foreground", children: "Ready to Experience the Difference?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 text-lg max-w-xl mx-auto", children: "Explore our full range of pure, natural oils and FMCG products — crafted with care, delivered to your door." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", "data-ocid": "about-cta-shop", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          size: "lg",
          variant: "secondary",
          className: "mt-2 font-semibold px-8 shadow-elevated",
          children: "Shop Our Products"
        }
      ) })
    ] }) })
  ] });
}
export {
  About as default
};
