import { j as jsxRuntimeExports, h as cn, i as useParams, S as Separator, L as Link, a as Button } from "./index-BI22SEds.js";
import { O as OrderStatus } from "./backend.d-a0obWcNX.js";
import { b as useGetOrder } from "./use-checkout-CDcym4Vr.js";
import { C as CircleCheck } from "./circle-check-ijSkhhww.js";
import { P as Package } from "./package-DP-tmAjQ.js";
import { S as ShoppingBag } from "./shopping-bag-CRGvjw4d.js";
import "./backend-9wIc2dwm.js";
function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "skeleton",
      className: cn("bg-accent animate-pulse rounded-md", className),
      ...props
    }
  );
}
function StatusBadge({ status }) {
  const config = {
    [OrderStatus.Pending]: {
      label: "Pending",
      className: "bg-muted text-muted-foreground border-border"
    },
    [OrderStatus.Processing]: {
      label: "Processing",
      className: "bg-primary/10 text-primary border-primary/20"
    },
    [OrderStatus.Shipped]: {
      label: "Shipped",
      className: "bg-accent/10 text-accent border-accent/20"
    },
    [OrderStatus.Delivered]: {
      label: "Delivered",
      className: "bg-secondary/20 text-secondary border-secondary/30"
    },
    [OrderStatus.Cancelled]: {
      label: "Cancelled",
      className: "bg-destructive/10 text-destructive border-destructive/20"
    }
  };
  const { label, className } = config[status] ?? config[OrderStatus.Pending];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${className}`,
      children: label
    }
  );
}
function OrderConfirmationPage() {
  const { orderId } = useParams({ from: "/order-confirmation/$orderId" });
  const resolvedId = orderId || sessionStorage.getItem("pureessence_last_order") || "";
  const { data: order, isLoading } = useGetOrder(resolvedId);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-48" }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-12 max-w-2xl space-y-4", children: ["sk1", "sk2", "sk3"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-full rounded-xl" }, k)) })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-3xl text-foreground", children: "Order Confirmed" }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-10 max-w-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-2xl p-8 flex flex-col items-center text-center space-y-4 mb-8",
          "data-ocid": "order-success-banner",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-9 w-9 text-secondary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground", children: "Thank you for your order!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "We've received your order and are getting it ready." })
            ] }),
            resolvedId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 rounded-xl px-6 py-3 w-full", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Order Number" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "p",
                {
                  className: "font-mono font-bold text-foreground text-lg tracking-wide",
                  "data-ocid": "order-number",
                  children: [
                    "#",
                    resolvedId
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-4 w-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Estimated delivery: 3–5 business days" })
            ] })
          ]
        }
      ),
      order ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-2xl overflow-hidden mb-6",
          "data-ocid": "order-details",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 border-b border-border flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: "Order Details" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: order.status })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 space-y-3", children: order.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center justify-between text-sm",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 h-5 bg-primary/10 text-primary text-[11px] font-bold rounded-full flex items-center justify-center", children: Number(item.quantity) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: item.name })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground font-medium", children: [
                    "$",
                    (item.price * Number(item.quantity)).toFixed(2)
                  ] })
                ]
              },
              `${item.productId}-${item.name}`
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 flex justify-between items-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground", children: "Order Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-xl text-foreground", children: [
                "$",
                order.total.toFixed(2)
              ] })
            ] }),
            order.shippingAddress && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium uppercase tracking-wide", children: "Shipping To" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground", children: order.shippingAddress })
              ] })
            ] })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-2xl p-6 text-center mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Order details will be available shortly." }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col sm:flex-row gap-3",
          "data-ocid": "order-actions",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                className: "w-full",
                "data-ocid": "order-continue-shopping",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "h-4 w-4 mr-2" }),
                  "Continue Shopping"
                ]
              }
            ) }),
            resolvedId && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/order-confirmation/$orderId",
                params: { orderId: resolvedId },
                className: "flex-1",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "w-full", "data-ocid": "order-view-details", children: "View Order Details" })
              }
            )
          ]
        }
      )
    ] })
  ] });
}
export {
  OrderConfirmationPage as default
};
