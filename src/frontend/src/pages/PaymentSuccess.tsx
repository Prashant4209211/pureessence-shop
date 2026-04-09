import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "@tanstack/react-router";
import { CheckCircle2, Package, ShoppingBag } from "lucide-react";
import { useEffect } from "react";

export default function PaymentSuccessPage() {
  const navigate = useNavigate();
  const orderId = sessionStorage.getItem("pureessence_last_order");

  useEffect(() => {
    // If we have an orderId, redirect to the confirmation page
    if (orderId) {
      sessionStorage.removeItem("pureessence_last_order");
      navigate({ to: `/order-confirmation/${orderId}` });
    }
  }, [orderId, navigate]);

  // Show briefly while redirecting
  return (
    <div className="bg-background min-h-screen flex items-center justify-center px-4">
      <div className="bg-card border border-border rounded-2xl p-10 max-w-md w-full flex flex-col items-center text-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center">
          <CheckCircle2 className="h-9 w-9 text-secondary" />
        </div>
        <div className="space-y-1">
          <h1 className="font-display font-bold text-2xl text-foreground">
            Payment Successful!
          </h1>
          <p className="text-muted-foreground">
            Your payment has been processed. Redirecting to your order details…
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Package className="h-4 w-4" />
          <span>Estimated delivery: 3–5 business days</span>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full">
          <Link to="/shop" className="flex-1">
            <Button variant="outline" className="w-full">
              <ShoppingBag className="h-4 w-4 mr-2" />
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
