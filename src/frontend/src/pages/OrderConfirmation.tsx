import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import { CheckCircle2, Package, ShoppingBag } from "lucide-react";
import { OrderStatus } from "../backend.d";
import { useGetOrder } from "../hooks/use-checkout";

function StatusBadge({ status }: { status: OrderStatus }) {
  const config: Record<OrderStatus, { label: string; className: string }> = {
    [OrderStatus.Pending]: {
      label: "Pending",
      className: "bg-muted text-muted-foreground border-border",
    },
    [OrderStatus.Processing]: {
      label: "Processing",
      className: "bg-primary/10 text-primary border-primary/20",
    },
    [OrderStatus.Shipped]: {
      label: "Shipped",
      className: "bg-accent/10 text-accent border-accent/20",
    },
    [OrderStatus.Delivered]: {
      label: "Delivered",
      className: "bg-secondary/20 text-secondary border-secondary/30",
    },
    [OrderStatus.Cancelled]: {
      label: "Cancelled",
      className: "bg-destructive/10 text-destructive border-destructive/20",
    },
  };
  const { label, className } = config[status] ?? config[OrderStatus.Pending];
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${className}`}
    >
      {label}
    </span>
  );
}

export default function OrderConfirmationPage() {
  const { orderId } = useParams({ from: "/order-confirmation/$orderId" });
  // Also check sessionStorage fallback for direct redirect from Stripe
  const resolvedId =
    orderId || sessionStorage.getItem("pureessence_last_order") || "";

  const { data: order, isLoading } = useGetOrder(resolvedId);

  if (isLoading) {
    return (
      <div className="bg-background min-h-screen">
        <div className="bg-card border-b border-border">
          <div className="container mx-auto px-4 py-10">
            <Skeleton className="h-8 w-48" />
          </div>
        </div>
        <div className="container mx-auto px-4 py-12 max-w-2xl space-y-4">
          {["sk1", "sk2", "sk3"].map((k) => (
            <Skeleton key={k} className="h-20 w-full rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-10">
          <h1 className="font-display font-bold text-3xl text-foreground">
            Order Confirmed
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 max-w-2xl">
        {/* Success Hero */}
        <div
          className="bg-card border border-border rounded-2xl p-8 flex flex-col items-center text-center space-y-4 mb-8"
          data-ocid="order-success-banner"
        >
          <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center">
            <CheckCircle2 className="h-9 w-9 text-secondary" />
          </div>
          <div className="space-y-1">
            <h2 className="font-display font-bold text-2xl text-foreground">
              Thank you for your order!
            </h2>
            <p className="text-muted-foreground">
              We've received your order and are getting it ready.
            </p>
          </div>

          {resolvedId && (
            <div className="bg-muted/50 rounded-xl px-6 py-3 w-full">
              <p className="text-xs text-muted-foreground mb-1">Order Number</p>
              <p
                className="font-mono font-bold text-foreground text-lg tracking-wide"
                data-ocid="order-number"
              >
                #{resolvedId}
              </p>
            </div>
          )}

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Package className="h-4 w-4" />
            <span>Estimated delivery: 3–5 business days</span>
          </div>
        </div>

        {/* Order Details */}
        {order ? (
          <div
            className="bg-card border border-border rounded-2xl overflow-hidden mb-6"
            data-ocid="order-details"
          >
            <div className="px-6 py-4 border-b border-border flex items-center justify-between">
              <h3 className="font-display font-semibold text-foreground">
                Order Details
              </h3>
              <StatusBadge status={order.status} />
            </div>

            <div className="p-6 space-y-3">
              {order.items.map((item) => (
                <div
                  key={`${item.productId}-${item.name}`}
                  className="flex items-center justify-between text-sm"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 bg-primary/10 text-primary text-[11px] font-bold rounded-full flex items-center justify-center">
                      {Number(item.quantity)}
                    </span>
                    <span className="text-foreground font-medium">
                      {item.name}
                    </span>
                  </div>
                  <span className="text-foreground font-medium">
                    ${(item.price * Number(item.quantity)).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <Separator />

            <div className="px-6 py-4 flex justify-between items-center">
              <span className="font-display font-semibold text-foreground">
                Order Total
              </span>
              <span className="font-display font-bold text-xl text-foreground">
                ${order.total.toFixed(2)}
              </span>
            </div>

            {order.shippingAddress && (
              <>
                <Separator />
                <div className="px-6 py-4 space-y-1">
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                    Shipping To
                  </p>
                  <p className="text-sm text-foreground">
                    {order.shippingAddress}
                  </p>
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="bg-card border border-border rounded-2xl p-6 text-center mb-6">
            <p className="text-muted-foreground text-sm">
              Order details will be available shortly.
            </p>
          </div>
        )}

        {/* Actions */}
        <div
          className="flex flex-col sm:flex-row gap-3"
          data-ocid="order-actions"
        >
          <Link to="/shop" className="flex-1">
            <Button
              variant="outline"
              className="w-full"
              data-ocid="order-continue-shopping"
            >
              <ShoppingBag className="h-4 w-4 mr-2" />
              Continue Shopping
            </Button>
          </Link>
          {resolvedId && (
            <Link
              to="/order-confirmation/$orderId"
              params={{ orderId: resolvedId }}
              className="flex-1"
            >
              <Button className="w-full" data-ocid="order-view-details">
                View Order Details
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
