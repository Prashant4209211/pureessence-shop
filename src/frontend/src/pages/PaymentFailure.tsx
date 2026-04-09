import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { AlertCircle, ArrowLeft, ShoppingCart } from "lucide-react";

export default function PaymentFailurePage() {
  return (
    <div className="bg-background min-h-screen flex items-center justify-center px-4">
      <div className="bg-card border border-border rounded-2xl p-10 max-w-md w-full flex flex-col items-center text-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center">
          <AlertCircle className="h-9 w-9 text-destructive" />
        </div>
        <div className="space-y-1">
          <h1 className="font-display font-bold text-2xl text-foreground">
            Payment Cancelled
          </h1>
          <p className="text-muted-foreground">
            Your payment was not completed. Your cart items are still saved —
            you can try again whenever you're ready.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full">
          <Link to="/cart" className="flex-1">
            <Button className="w-full" data-ocid="payment-failure-retry">
              <ShoppingCart className="h-4 w-4 mr-2" />
              Return to Cart
            </Button>
          </Link>
          <Link to="/shop" className="flex-1">
            <Button variant="outline" className="w-full">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
