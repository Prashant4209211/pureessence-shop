import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";

function CartEmpty() {
  return (
    <div
      className="flex flex-col items-center justify-center py-24 gap-6 text-center"
      data-ocid="cart-empty-state"
    >
      <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center">
        <ShoppingBag className="h-12 w-12 text-muted-foreground" />
      </div>
      <div className="space-y-2">
        <h2 className="font-display font-semibold text-2xl text-foreground">
          Your cart is empty
        </h2>
        <p className="text-muted-foreground max-w-xs">
          Looks like you haven't added anything yet. Browse our collection and
          find something you'll love.
        </p>
      </div>
      <Link to="/shop">
        <Button size="lg" data-ocid="cart-empty-cta">
          Continue Shopping
        </Button>
      </Link>
    </div>
  );
}

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, cartTotal } = useCart();

  const shipping = cartTotal >= 50 ? 0 : 5;
  const taxRate = 0.08;
  const tax = cartTotal * taxRate;
  const orderTotal = cartTotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="bg-background min-h-screen">
        <div className="bg-card border-b border-border">
          <div className="container mx-auto px-4 py-10">
            <h1 className="font-display font-bold text-3xl text-foreground">
              Shopping Cart
            </h1>
          </div>
        </div>
        <div className="container mx-auto px-4">
          <CartEmpty />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen">
      {/* Page header */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-10">
          <h1 className="font-display font-bold text-3xl text-foreground">
            Shopping Cart
          </h1>
          <p className="text-muted-foreground mt-1">
            {items.length} item{items.length !== 1 ? "s" : ""} in your cart
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4" data-ocid="cart-items-list">
            {items.map((item) => (
              <div
                key={`${item.productId}-${item.size}`}
                className="bg-card border border-border rounded-xl p-4 sm:p-5 flex gap-4"
                data-ocid={`cart-item-${item.productId}`}
              >
                {/* Product image */}
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden bg-muted shrink-0">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 space-y-1">
                  <h3 className="font-display font-semibold text-foreground text-sm sm:text-base truncate">
                    {item.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Size: {item.size}
                  </p>
                  <p className="text-sm font-medium text-[oklch(var(--accent))]">
                    ${item.price.toFixed(2)} each
                  </p>
                </div>

                {/* Controls */}
                <div className="flex flex-col items-end justify-between gap-3 shrink-0">
                  {/* Line total */}
                  <p className="font-display font-bold text-foreground text-base sm:text-lg">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>

                  <div className="flex items-center gap-2">
                    {/* Quantity */}
                    <div className="flex items-center border border-border rounded-lg overflow-hidden">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.size,
                            item.quantity - 1,
                          )
                        }
                        className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                        aria-label="Decrease quantity"
                        data-ocid={`cart-qty-dec-${item.productId}`}
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span
                        className="w-8 h-8 flex items-center justify-center text-sm font-medium text-foreground border-x border-border"
                        aria-label={`Quantity: ${item.quantity}`}
                      >
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.size,
                            item.quantity + 1,
                          )
                        }
                        className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                        aria-label="Increase quantity"
                        data-ocid={`cart-qty-inc-${item.productId}`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Remove */}
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.productId, item.size)}
                      className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-destructive transition-colors rounded-lg hover:bg-destructive/10"
                      aria-label={`Remove ${item.name} from cart`}
                      data-ocid={`cart-remove-${item.productId}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div
            className="bg-card border border-border rounded-xl p-6 sticky top-24 space-y-4"
            data-ocid="cart-summary"
          >
            <h2 className="font-display font-semibold text-lg text-foreground">
              Order Summary
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span className="text-foreground font-medium">
                  ${cartTotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Estimated Shipping</span>
                <span
                  className={
                    shipping === 0
                      ? "text-secondary font-medium"
                      : "text-foreground font-medium"
                  }
                >
                  {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              {cartTotal < 50 && (
                <p className="text-xs text-muted-foreground bg-muted/50 rounded-lg px-3 py-2">
                  Add ${(50 - cartTotal).toFixed(2)} more for free shipping
                </p>
              )}
              <div className="flex justify-between text-muted-foreground">
                <span>Estimated Tax (8%)</span>
                <span className="text-foreground font-medium">
                  ${tax.toFixed(2)}
                </span>
              </div>
            </div>

            <Separator />

            <div className="flex justify-between items-center">
              <span className="font-display font-semibold text-foreground">
                Order Total
              </span>
              <span className="font-display font-bold text-xl text-foreground">
                ${orderTotal.toFixed(2)}
              </span>
            </div>

            <div className="space-y-2 pt-2">
              <Link to="/checkout" className="block">
                <Button
                  className="w-full"
                  size="lg"
                  data-ocid="cart-proceed-checkout"
                >
                  Proceed to Checkout
                </Button>
              </Link>
              <Link to="/shop" className="block">
                <Button
                  variant="outline"
                  className="w-full"
                  data-ocid="cart-continue-shopping"
                >
                  Continue Shopping
                </Button>
              </Link>
            </div>

            <p className="text-xs text-muted-foreground text-center flex items-center justify-center gap-1">
              🔒 Secure checkout powered by Stripe
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
