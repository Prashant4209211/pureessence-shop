import { c as createLucideIcon, k as useCart, e as useNavigate, r as reactExports, j as jsxRuntimeExports, a as Button, u as ue, S as Separator } from "./index-BI22SEds.js";
import { I as Input } from "./input-CKMpI-Bk.js";
import { L as Label } from "./label-CV4y7joO.js";
import { u as useCreateOrder, a as useCreateCheckoutSession } from "./use-checkout-CDcym4Vr.js";
import { S as ShoppingBag } from "./shopping-bag-CRGvjw4d.js";
import { C as CircleAlert } from "./circle-alert-uX2kzGHs.js";
import "./backend-9wIc2dwm.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode);
const EMPTY_FORM = {
  fullName: "",
  email: "",
  phone: "",
  address1: "",
  address2: "",
  city: "",
  state: "",
  zip: "",
  country: "United States"
};
function OrderSummaryPanel({
  cartTotal,
  shipping,
  tax,
  orderTotal,
  items
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-6 space-y-4 sticky top-24", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground", children: "Order Summary" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 max-h-72 overflow-y-auto pr-1", children: items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-lg overflow-hidden bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: item.imageUrl,
                alt: item.name,
                className: "w-full h-full object-cover"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center", children: item.quantity })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: item.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: item.size })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground shrink-0", children: [
            "$",
            (item.price * item.quantity).toFixed(2)
          ] })
        ]
      },
      `${item.name}-${item.size}`
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Subtotal" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground", children: [
          "$",
          cartTotal.toFixed(2)
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Shipping" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: shipping === 0 ? "text-secondary font-medium" : "text-foreground",
            children: shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Tax (8%)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground", children: [
          "$",
          tax.toFixed(2)
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground", children: "Total" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-xl text-foreground", children: [
        "$",
        orderTotal.toFixed(2)
      ] })
    ] })
  ] });
}
function CheckoutPage() {
  const { items, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const [errors, setErrors] = reactExports.useState({});
  const createOrder = useCreateOrder();
  const createCheckoutSession = useCreateCheckoutSession();
  const shipping = cartTotal >= 50 ? 0 : 5;
  const tax = cartTotal * 0.08;
  const orderTotal = cartTotal + shipping + tax;
  if (items.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "h-12 w-12 text-muted-foreground" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-xl text-foreground", children: "Your cart is empty" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Add items to your cart before checking out." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: () => navigate({ to: "/shop" }), children: "Browse Products" })
    ] });
  }
  function validate() {
    const newErrors = {};
    if (!form.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Valid email is required";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    if (!form.address1.trim()) newErrors.address1 = "Address is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    if (!form.state.trim()) newErrors.state = "State / Province is required";
    if (!form.zip.trim()) newErrors.zip = "ZIP / Postal code is required";
    if (!form.country.trim()) newErrors.country = "Country is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    const shippingAddress = [
      form.address1,
      form.address2,
      form.city,
      form.state,
      form.zip,
      form.country
    ].filter(Boolean).join(", ");
    try {
      const orderId = await createOrder.mutateAsync({
        items: items.map((item) => ({
          productId: item.productId,
          name: item.name,
          price: item.price,
          quantity: BigInt(item.quantity)
        })),
        total: orderTotal,
        shippingAddress,
        customerEmail: form.email
      });
      const shoppingItems = items.map((item) => ({
        currency: "usd",
        productName: item.name,
        productDescription: `Size: ${item.size}`,
        priceInCents: Math.round(item.price * 100),
        quantity: item.quantity
      }));
      const session = await createCheckoutSession.mutateAsync(shoppingItems);
      if (!(session == null ? void 0 : session.url)) throw new Error("Stripe session missing url");
      clearCart();
      sessionStorage.setItem("pureessence_last_order", orderId);
      window.location.href = session.url;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      ue.error("Checkout failed", { description: message });
    }
  }
  function field(id, label, props) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: id, className: "text-sm font-medium text-foreground", children: [
        label,
        (props == null ? void 0 : props.required) !== false && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive ml-0.5", children: "*" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id,
          value: form[id],
          onChange: (e) => {
            setForm((prev) => ({ ...prev, [id]: e.target.value }));
            if (errors[id]) setErrors((prev) => ({ ...prev, [id]: void 0 }));
          },
          onBlur: () => validate(),
          className: errors[id] ? "border-destructive focus-visible:ring-destructive" : "",
          "data-ocid": `checkout-field-${id}`,
          ...props
        }
      ),
      errors[id] && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-destructive flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-3 w-3" }),
        errors[id]
      ] })
    ] });
  }
  const isLoading = createOrder.isPending || createCheckoutSession.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-3xl text-foreground", children: "Checkout" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "Complete your order securely" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-8 md:py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("form", { onSubmit: handleSubmit, noValidate: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-5 gap-8 items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-3 space-y-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-6 space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground", children: "Shipping Information" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sm:col-span-2", children: field("fullName", "Full Name", {
              placeholder: "Jane Smith",
              autoComplete: "name",
              required: true
            }) }),
            field("email", "Email Address", {
              type: "email",
              placeholder: "jane@example.com",
              autoComplete: "email",
              required: true
            }),
            field("phone", "Phone Number", {
              type: "tel",
              placeholder: "+1 (555) 000-0000",
              autoComplete: "tel",
              required: true
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sm:col-span-2", children: field("address1", "Address Line 1", {
              placeholder: "123 Main St",
              autoComplete: "address-line1",
              required: true
            }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sm:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Label,
                {
                  htmlFor: "address2",
                  className: "text-sm font-medium text-foreground",
                  children: [
                    "Address Line 2",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal", children: "(optional)" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "address2",
                  value: form.address2,
                  onChange: (e) => setForm((prev) => ({
                    ...prev,
                    address2: e.target.value
                  })),
                  placeholder: "Apt, suite, unit, etc.",
                  autoComplete: "address-line2",
                  "data-ocid": "checkout-field-address2"
                }
              )
            ] }) }),
            field("city", "City", {
              placeholder: "New York",
              autoComplete: "address-level2",
              required: true
            }),
            field("state", "State / Province", {
              placeholder: "NY",
              autoComplete: "address-level1",
              required: true
            }),
            field("zip", "ZIP / Postal Code", {
              placeholder: "10001",
              autoComplete: "postal-code",
              required: true
            }),
            field("country", "Country", {
              placeholder: "United States",
              autoComplete: "country-name",
              required: true
            })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-6 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground", children: "Payment" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 bg-primary/5 border border-primary/20 rounded-lg p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-5 w-5 text-primary shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Secure payment via Stripe" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "You'll be securely redirected to Stripe to complete your payment. We accept Visa, Mastercard, Amex, and more." })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 items-center", children: ["Visa", "MC", "Amex", "Discover"].map((card) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "px-2.5 py-1 bg-muted rounded text-xs font-medium text-muted-foreground border border-border",
              children: card
            },
            card
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "submit",
            size: "lg",
            className: "w-full",
            disabled: isLoading,
            "data-ocid": "checkout-submit",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-4 w-4 mr-2" }),
              isLoading ? "Processing…" : `Pay $${orderTotal.toFixed(2)} Securely`
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        OrderSummaryPanel,
        {
          items,
          cartTotal,
          shipping,
          tax,
          orderTotal
        }
      ) })
    ] }) }) })
  ] });
}
export {
  CheckoutPage as default
};
