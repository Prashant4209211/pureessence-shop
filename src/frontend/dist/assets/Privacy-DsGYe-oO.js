import { j as jsxRuntimeExports } from "./index-BI22SEds.js";
import { S as SectionHeader } from "./SectionHeader-DU39qiiM.js";
const sections = [
  {
    id: "introduction",
    title: "1. Introduction",
    content: [
      "Welcome to PureEssence ('we', 'us', or 'our'). We are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or make a purchase.",
      "By using our services, you agree to the collection and use of information in accordance with this policy. If you do not agree with the terms of this Privacy Policy, please refrain from using our services."
    ]
  },
  {
    id: "information-we-collect",
    title: "2. Information We Collect",
    content: [
      "We may collect personal information that you voluntarily provide to us, including:",
      "• Name, email address, and contact number when you create an account or contact us\n• Shipping and billing address when you place an order\n• Payment card details (processed securely through our payment provider; we do not store full card numbers)\n• Order history and preferences\n• Messages or inquiries you submit through our contact form",
      "We may also automatically collect certain information about your device, including IP address, browser type, operating system, referring URLs, and pages visited, through cookies and similar tracking technologies."
    ]
  },
  {
    id: "how-we-use",
    title: "3. How We Use Your Information",
    content: [
      "We use the information we collect to:",
      "• Process and fulfill your orders, including sending order confirmations and shipping updates\n• Respond to your inquiries and provide customer support\n• Send promotional communications and newsletters (with your consent)\n• Improve our website, products, and services\n• Detect and prevent fraud and unauthorized access\n• Comply with applicable laws and regulations"
    ]
  },
  {
    id: "data-storage",
    title: "4. Data Storage and Security",
    content: [
      "Your information is stored on our secure servers hosted on the Internet Computer blockchain, which provides cryptographic security and data integrity guarantees. We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, loss, or alteration.",
      "While we strive to use commercially acceptable means to protect your personal information, no method of transmission over the internet or method of electronic storage is 100% secure."
    ]
  },
  {
    id: "third-party",
    title: "5. Third-Party Services",
    content: [
      "We may share your information with third-party service providers that assist us in operating our website and conducting our business, such as payment processors, shipping carriers, and analytics platforms. These providers are contractually obligated to keep your information confidential and use it only as directed by us.",
      "We do not sell, trade, or rent your personal information to third parties for their marketing purposes."
    ]
  },
  {
    id: "cookies",
    title: "6. Cookies",
    content: [
      "We use cookies and similar tracking technologies to enhance your browsing experience, analyze site traffic, and personalize content. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, some features of our website may not function properly without cookies.",
      "Types of cookies we use: Essential cookies (required for site functionality), Analytics cookies (to understand usage patterns), and Preference cookies (to remember your settings)."
    ]
  },
  {
    id: "your-rights",
    title: "7. Your Rights",
    content: [
      "Depending on your location, you may have the following rights regarding your personal data:",
      "• Right to access: Request a copy of the personal data we hold about you\n• Right to rectification: Request correction of inaccurate or incomplete data\n• Right to erasure: Request deletion of your personal data in certain circumstances\n• Right to restrict processing: Request we limit how we use your data\n• Right to data portability: Receive your data in a machine-readable format\n• Right to object: Object to our processing of your personal data",
      "To exercise any of these rights, please contact us at the details provided below."
    ]
  },
  {
    id: "contact-us",
    title: "8. Contact Us",
    content: [
      "If you have any questions or concerns about this Privacy Policy or our data practices, please contact us:",
      "Email: hello@pureessence.com\nPhone: +1 800 PUREESS\nAddress: 123 Natural Way, Green City, CA 90210"
    ]
  }
];
function Privacy() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Privacy Policy",
          subtitle: "How we collect, use, and protect your personal information.",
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
            className: "text-muted-foreground text-sm leading-relaxed whitespace-pre-line",
            children: paragraph
          },
          paragraph.slice(0, 40)
        )) })
      ] }, section.id)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-14 bg-muted/30 border border-border rounded-xl p-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
        "This policy is effective as of",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "January 1, 2025" }),
        ". We may update this policy from time to time. Continued use of our services constitutes acceptance of the revised policy."
      ] }) })
    ] }) })
  ] });
}
export {
  Privacy as default
};
