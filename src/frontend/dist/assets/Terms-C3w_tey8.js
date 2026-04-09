import { j as jsxRuntimeExports } from "./index-BI22SEds.js";
import { S as SectionHeader } from "./SectionHeader-DU39qiiM.js";
const sections = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    content: [
      "By accessing or using the PureEssence website ('Site') or purchasing our products, you agree to be bound by these Terms and Conditions ('Terms'). If you do not agree to these Terms, you may not access or use the Site.",
      "We reserve the right to modify these Terms at any time. Continued use of the Site following the posting of changes constitutes your acceptance of the revised Terms."
    ]
  },
  {
    id: "products-pricing",
    title: "2. Products and Pricing",
    content: [
      "We strive to display our products and pricing as accurately as possible. However, we reserve the right to correct any errors, inaccuracies, or omissions and to change or update information at any time without prior notice.",
      "Prices for our products are subject to change without notice. We reserve the right to discontinue any product at any time without liability to you.",
      "All product images are representative of the item. Actual color, texture, or appearance may vary slightly due to display settings or manufacturing variation."
    ]
  },
  {
    id: "orders-payment",
    title: "3. Orders and Payment",
    content: [
      "When you place an order, you are making an offer to purchase a product at the listed price. We reserve the right to refuse or cancel any order for any reason, including but not limited to product availability, suspected fraud, or errors in pricing.",
      "Payment must be made in full at the time of order. We accept major credit and debit cards. All transactions are encrypted and processed securely.",
      "You represent and warrant that you have the legal right to use any payment method provided in connection with your order."
    ]
  },
  {
    id: "shipping-delivery",
    title: "4. Shipping and Delivery",
    content: [
      "We ship to addresses within the United States and selected international destinations. Shipping times and costs vary based on location and selected shipping method.",
      "Estimated delivery dates are not guaranteed. PureEssence is not liable for delays caused by the carrier, weather, customs, or other factors beyond our control.",
      "Risk of loss and title for products pass to you upon delivery to the carrier."
    ]
  },
  {
    id: "intellectual-property",
    title: "5. Intellectual Property",
    content: [
      "All content on the Site, including but not limited to text, graphics, logos, product images, audio clips, digital downloads, and software, is the property of PureEssence or its content suppliers and is protected by applicable intellectual property laws.",
      "You may not reproduce, distribute, transmit, modify, or create derivative works from any Site content without our express written consent."
    ]
  },
  {
    id: "limitation-liability",
    title: "6. Limitation of Liability",
    content: [
      "To the fullest extent permitted by applicable law, PureEssence shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation loss of profits, data, or goodwill, arising out of or in connection with these Terms or your use of the Site or products.",
      "Our total liability in any matter arising from these Terms shall not exceed the amount paid by you for the product giving rise to the claim.",
      "Some jurisdictions do not allow limitations on implied warranties or exclusion of incidental or consequential damages, so some of the above limitations may not apply to you."
    ]
  },
  {
    id: "governing-law",
    title: "7. Governing Law",
    content: [
      "These Terms shall be governed by and construed in accordance with the laws of the State of California, without regard to its conflict of law principles.",
      "Any disputes arising out of or related to these Terms or the Site shall be resolved exclusively in the state or federal courts located in Los Angeles County, California.",
      "If any provision of these Terms is found to be unenforceable, the remaining provisions shall continue in full force and effect."
    ]
  }
];
function Terms() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Terms & Conditions",
          subtitle: "Please read these terms carefully before using our website or purchasing products.",
          accent: true
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground mt-4", children: "Last updated: January 1, 2025" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-14 md:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "bg-muted/40 border border-border rounded-xl p-6 mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-sm font-semibold text-foreground uppercase tracking-wide mb-4", children: "Table of Contents" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "space-y-2", children: sections.map((section) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: `#${section.id}`,
            className: "text-sm text-primary hover:underline",
            children: section.title
          }
        ) }, section.id)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-12", children: sections.map((section) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { id: section.id, className: "scroll-mt-24", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold text-foreground mb-4 pb-3 border-b border-border", children: section.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: section.content.map((paragraph) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-muted-foreground text-sm leading-relaxed",
            children: paragraph
          },
          paragraph.slice(0, 40)
        )) })
      ] }, section.id)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-14 bg-muted/30 border border-border rounded-xl p-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
        "These Terms are effective as of",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "January 1, 2025" }),
        ". For questions, contact us at",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: "mailto:hello@pureessence.com",
            className: "text-primary hover:underline",
            children: "hello@pureessence.com"
          }
        ),
        "."
      ] }) })
    ] }) })
  ] });
}
export {
  Terms as default
};
