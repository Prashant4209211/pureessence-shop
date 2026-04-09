import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, B as Badge, L as Link, a as Button, P as ProductCardSkeleton, b as Leaf, d as LoadingSpinner, u as ue } from "./index-BI22SEds.js";
import { I as Input } from "./input-CKMpI-Bk.js";
import { u as useActor, c as createActor } from "./backend-9wIc2dwm.js";
import { u as useFeaturedProducts, P as ProductCard } from "./use-products-Df1PQWLl.js";
import { S as SectionHeader } from "./SectionHeader-DU39qiiM.js";
import { m as motion, C as ChevronRight } from "./proxy-swQO4yTv.js";
import { A as Award, S as ShieldCheck } from "./shield-check-BtmOFm-R.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2", key: "wrbu53" }],
  ["path", { d: "M15 18H9", key: "1lyqi6" }],
  [
    "path",
    {
      d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
      key: "lysw3i"
    }
  ],
  ["circle", { cx: "17", cy: "18", r: "2", key: "332jqn" }],
  ["circle", { cx: "7", cy: "18", r: "2", key: "19iecd" }]
];
const Truck = createLucideIcon("truck", __iconNode$1);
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
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
function NaturePattern() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      className: "absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none",
      xmlns: "http://www.w3.org/2000/svg",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "pattern",
          {
            id: "nature-pattern",
            x: "0",
            y: "0",
            width: "80",
            height: "80",
            patternUnits: "userSpaceOnUse",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "path",
                {
                  d: "M40 10 C55 10 65 25 65 40 C65 55 55 70 40 70 C25 70 15 55 15 40 C15 25 25 10 40 10Z",
                  fill: "none",
                  stroke: "white",
                  strokeWidth: "1"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "line",
                {
                  x1: "40",
                  y1: "10",
                  x2: "40",
                  y2: "70",
                  stroke: "white",
                  strokeWidth: "0.8"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "line",
                {
                  x1: "30",
                  y1: "30",
                  x2: "50",
                  y2: "50",
                  stroke: "white",
                  strokeWidth: "0.5"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "line",
                {
                  x1: "25",
                  y1: "42",
                  x2: "55",
                  y2: "42",
                  stroke: "white",
                  strokeWidth: "0.5"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "line",
                {
                  x1: "30",
                  y1: "55",
                  x2: "50",
                  y2: "35",
                  stroke: "white",
                  strokeWidth: "0.5"
                }
              )
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "100%", height: "100%", fill: "url(#nature-pattern)" })
      ]
    }
  );
}
const reasons = [
  {
    icon: Leaf,
    title: "Pure Ingredients",
    desc: "Every product is crafted from 100% natural, carefully sourced ingredients with no harmful additives or preservatives."
  },
  {
    icon: ShieldCheck,
    title: "Trusted Quality",
    desc: "Rigorously tested and certified, our products meet the highest quality standards for safety and efficacy."
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    desc: "Same-day dispatch on all orders placed before 2pm. Free tracked shipping on orders over $50."
  }
];
const features = [
  { icon: Sparkles, label: "100% Natural" },
  { icon: Award, label: "Award-Winning Formulas" },
  { icon: Zap, label: "Fast Dispatch" },
  { icon: ShieldCheck, label: "Quality Certified" }
];
function NewsletterSection() {
  const { actor } = useActor(createActor);
  const [email, setEmail] = reactExports.useState("");
  const [loading, setLoading] = reactExports.useState(false);
  const [subscribed, setSubscribed] = reactExports.useState(false);
  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    if (!actor) {
      ue.error("Service unavailable, please try again.");
      return;
    }
    setLoading(true);
    try {
      await actor.subscribeNewsletter(email.trim());
      setSubscribed(true);
      ue.success("You're subscribed! Welcome to the PureEssence family.");
    } catch {
      ue.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      className: "py-20 bg-[oklch(var(--primary))]",
      "aria-labelledby": "newsletter-heading",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 max-w-2xl text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          transition: { duration: 0.5 },
          viewport: { once: true },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-white/20 text-white border-0 mb-4 text-xs tracking-widest uppercase", children: "Stay Connected" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h2",
              {
                id: "newsletter-heading",
                className: "font-display text-3xl md:text-4xl font-bold text-white mb-3",
                children: "Get Exclusive Offers & Tips"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/75 mb-8 text-base leading-relaxed", children: "Subscribe to our newsletter for wellness tips, new product launches, and members-only discounts." }),
            subscribed ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center justify-center gap-3 bg-white/15 rounded-2xl p-6 text-white font-semibold text-lg",
                "data-ocid": "newsletter-success",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-6 w-6 text-green-300" }),
                  "Thank you! You're on the list."
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "form",
              {
                onSubmit: handleSubscribe,
                className: "flex flex-col sm:flex-row gap-3",
                "data-ocid": "newsletter-form",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      type: "email",
                      placeholder: "your@email.com",
                      value: email,
                      onChange: (e) => setEmail(e.target.value),
                      required: true,
                      className: "flex-1 bg-white/15 border-white/30 text-white placeholder:text-white/50 focus:border-white focus:ring-white/30 h-12 rounded-xl",
                      "data-ocid": "newsletter-email-input",
                      "aria-label": "Email address"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "submit",
                      disabled: loading,
                      className: "bg-[oklch(var(--accent))] hover:bg-[oklch(var(--accent)/0.85)] text-white h-12 px-8 rounded-xl font-semibold transition-smooth shrink-0",
                      "data-ocid": "newsletter-subscribe-btn",
                      children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "sm" }) : "Subscribe Now"
                    }
                  )
                ]
              }
            )
          ]
        }
      ) })
    }
  );
}
function HomePage() {
  const featuredRef = reactExports.useRef(null);
  const { data: featured, isLoading } = useFeaturedProducts();
  const scrollToFeatured = () => {
    var _a;
    (_a = featuredRef.current) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative overflow-hidden flex items-center min-h-[92vh]",
        "aria-label": "Hero",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 z-0",
              style: {
                background: "linear-gradient(135deg, var(--hero-from, hsl(220 60% 12%)) 0%, var(--hero-mid, hsl(220 55% 18%)) 40%, var(--hero-to, hsl(30 65% 28%)) 100%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 z-[1]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: "/assets/generated/hero-oils-products.dim_1200x700.jpg",
                alt: "PureEssence natural oils and products",
                className: "w-full h-full object-cover opacity-25"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-[oklch(0.28_0.15_240/0.85)] via-[oklch(0.30_0.14_240/0.6)] to-transparent" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 z-[2]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(NaturePattern, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 max-w-6xl relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 30 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.7, ease: "easeOut" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-white/15 text-white border border-white/30 backdrop-blur-sm mb-5 text-xs tracking-widest uppercase px-4 py-1.5", children: "Premium Oils & FMCG Products" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] text-white mb-4 tracking-tight", children: [
                  "Pure.",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[oklch(0.82_0.16_40)]", children: "Natural." }),
                  " ",
                  "Trusted."
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-lg md:text-xl leading-relaxed mb-8 max-w-md", children: "Discover PureEssence — premium cold-pressed oils and everyday essentials crafted from nature's finest ingredients for your family's wellbeing." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "lg",
                      className: "bg-[oklch(var(--accent))] hover:bg-[oklch(0.45_0.18_25)] text-white font-semibold px-8 h-12 rounded-xl gap-2 transition-smooth shadow-elevated",
                      "data-ocid": "hero-shop-now-btn",
                      children: [
                        "Shop Now ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
                      ]
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "lg",
                      variant: "outline",
                      onClick: scrollToFeatured,
                      className: "border-white/40 text-white bg-white/10 hover:bg-white/20 hover:text-white hover:border-white/60 backdrop-blur-sm font-semibold px-8 h-12 rounded-xl transition-smooth",
                      "data-ocid": "hero-browse-products-btn",
                      children: "Browse Products"
                    }
                  )
                ] })
              ]
            }
          ) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.button,
            {
              onClick: scrollToFeatured,
              className: "absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/60 hover:text-white transition-colors flex flex-col items-center gap-1 text-xs",
              animate: { y: [0, 6, 0] },
              transition: { repeat: Number.POSITIVE_INFINITY, duration: 1.6 },
              "aria-label": "Scroll to featured products",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] tracking-widest uppercase", children: "Discover" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4 rotate-90" })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[oklch(var(--card))] border-b border-border py-5 shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 max-w-5xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-6 md:gap-12", children: features.map(({ icon: Icon, label }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 10 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { delay: i * 0.08, duration: 0.4 },
        className: "flex items-center gap-2 text-sm font-medium text-foreground",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Icon,
            {
              className: "h-4 w-4 text-[oklch(var(--primary))]",
              "aria-hidden": "true"
            }
          ),
          label
        ]
      },
      label
    )) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-10 bg-gradient-to-r from-[oklch(var(--accent)/0.12)] via-[oklch(var(--secondary)/0.08)] to-[oklch(var(--accent)/0.12)]",
        "aria-label": "Promotions",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 max-w-5xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-10 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: -20 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { duration: 0.5 },
              className: "flex items-center gap-3 bg-card rounded-2xl px-7 py-4 shadow-subtle border border-border",
              "data-ocid": "promo-free-delivery",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Truck,
                  {
                    className: "h-8 w-8 text-[oklch(var(--primary))] shrink-0",
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-left", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-sm md:text-base", children: "Free Delivery" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs md:text-sm", children: "On orders over $50" })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden sm:block h-10 w-px bg-border" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: 20 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { duration: 0.5, delay: 0.1 },
              className: "flex items-center gap-3 bg-card rounded-2xl px-7 py-4 shadow-subtle border border-border",
              "data-ocid": "promo-first-order",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Sparkles,
                  {
                    className: "h-8 w-8 text-[oklch(var(--accent))] shrink-0",
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-left", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-sm md:text-base", children: "Save 15% Today" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs md:text-sm", children: "On your first order" })
                ] })
              ]
            }
          )
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        ref: featuredRef,
        className: "py-20 bg-background",
        "aria-labelledby": "featured-heading",
        "data-ocid": "featured-products-section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 max-w-6xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                SectionHeader,
                {
                  title: "Featured Products",
                  subtitle: "Handpicked bestsellers loved by thousands of happy customers worldwide.",
                  accent: true,
                  className: "mb-12"
                }
              )
            }
          ),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCardSkeleton, {}, i)) }) : featured && featured.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: featured.slice(0, 3).map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.1, duration: 0.5 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product })
            },
            product.id
          )) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-center py-16 text-muted-foreground",
              "data-ocid": "featured-empty",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "h-12 w-12 mx-auto mb-3 opacity-40" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-lg", children: "Products coming soon" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", children: "Check back shortly — we're stocking up!" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 12 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.4, delay: 0.3 },
              className: "mt-10 text-center",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "lg",
                  variant: "outline",
                  className: "gap-2 border-primary/40 text-primary hover:bg-primary/5 font-semibold px-8 rounded-xl transition-smooth",
                  "data-ocid": "view-all-products-btn",
                  children: [
                    "View All Products ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
                  ]
                }
              ) })
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 bg-muted/40", "aria-labelledby": "why-us-heading", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 max-w-5xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeader,
            {
              title: "Why Choose PureEssence?",
              subtitle: "We believe wellness starts with what you put in and on your body. Our promise to you is simple.",
              accent: true,
              className: "mb-14"
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8", children: reasons.map(({ icon: Icon, title, desc }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.12, duration: 0.5 },
          className: "flex flex-col items-center text-center p-8 bg-card rounded-2xl border border-border shadow-subtle hover:shadow-elevated transition-smooth hover:border-primary/20 group",
          "data-ocid": `why-us-card-${i}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-[oklch(var(--primary)/0.1)] flex items-center justify-center mb-5 group-hover:bg-[oklch(var(--primary)/0.18)] transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Icon,
              {
                className: "h-7 w-7 text-[oklch(var(--primary))]",
                "aria-hidden": "true"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-lg mb-2", children: title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: desc })
          ]
        },
        title
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(NewsletterSection, {})
  ] });
}
export {
  HomePage as default
};
