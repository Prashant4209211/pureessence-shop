import { e as useNavigate, r as reactExports, j as jsxRuntimeExports, L as Link, a as Button } from "./index-BI22SEds.js";
import { C as CircleCheck } from "./circle-check-ijSkhhww.js";
import { P as Package } from "./package-DP-tmAjQ.js";
import { S as ShoppingBag } from "./shopping-bag-CRGvjw4d.js";
function PaymentSuccessPage() {
  const navigate = useNavigate();
  const orderId = sessionStorage.getItem("pureessence_last_order");
  reactExports.useEffect(() => {
    if (orderId) {
      sessionStorage.removeItem("pureessence_last_order");
      navigate({ to: `/order-confirmation/${orderId}` });
    }
  }, [orderId, navigate]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background min-h-screen flex items-center justify-center px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-10 max-w-md w-full flex flex-col items-center text-center space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-9 w-9 text-secondary" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Payment Successful!" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Your payment has been processed. Redirecting to your order details…" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-4 w-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Estimated delivery: 3–5 business days" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col sm:flex-row gap-3 w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", className: "w-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "h-4 w-4 mr-2" }),
      "Continue Shopping"
    ] }) }) })
  ] }) });
}
export {
  PaymentSuccessPage as default
};
