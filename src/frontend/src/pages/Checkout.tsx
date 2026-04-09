import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useNavigate } from "@tanstack/react-router";
import { AlertCircle, Lock, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";
import {
  useCreateCheckoutSession,
  useCreateOrder,
} from "../hooks/use-checkout";

interface ShippingForm {
  fullName: string;
  email: string;
  phone: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

const EMPTY_FORM: ShippingForm = {
  fullName: "",
  email: "",
  phone: "",
  address1: "",
  address2: "",
  city: "",
  state: "",
  zip: "",
  country: "United States",
};

function OrderSummaryPanel({
  cartTotal,
  shipping,
  tax,
  orderTotal,
  items,
}: {
  cartTotal: number;
  shipping: number;
  tax: number;
  orderTotal: number;
  items: Array<{
    name: string;
    size: string;
    price: number;
    quantity: number;
    imageUrl: string;
  }>;
}) {
  return (
    <div className="bg-card border border-border rounded-xl p-6 space-y-4 sticky top-24">
      <h2 className="font-display font-semibold text-lg text-foreground">
        Order Summary
      </h2>
      <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
        {items.map((item) => (
          <div
            key={`${item.name}-${item.size}`}
            className="flex items-center gap-3"
          >
            <div className="relative shrink-0">
              <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                {item.quantity}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {item.name}
              </p>
              <p className="text-xs text-muted-foreground">{item.size}</p>
            </div>
            <p className="text-sm font-medium text-foreground shrink-0">
              ${(item.price * item.quantity).toFixed(2)}
            </p>
          </div>
        ))}
      </div>

      <Separator />

      <div className="space-y-2 text-sm">
        <div className="flex justify-between text-muted-foreground">
          <span>Subtotal</span>
          <span className="text-foreground">${cartTotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Shipping</span>
          <span
            className={
              shipping === 0 ? "text-secondary font-medium" : "text-foreground"
            }
          >
            {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
          </span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Tax (8%)</span>
          <span className="text-foreground">${tax.toFixed(2)}</span>
        </div>
      </div>

      <Separator />

      <div className="flex justify-between items-center">
        <span className="font-display font-semibold text-foreground">
          Total
        </span>
        <span className="font-display font-bold text-xl text-foreground">
          ${orderTotal.toFixed(2)}
        </span>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  const { items, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState<ShippingForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<ShippingForm>>({});

  const createOrder = useCreateOrder();
  const createCheckoutSession = useCreateCheckoutSession();

  const shipping = cartTotal >= 50 ? 0 : 5;
  const tax = cartTotal * 0.08;
  const orderTotal = cartTotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center px-4">
        <ShoppingBag className="h-12 w-12 text-muted-foreground" />
        <h2 className="font-display font-semibold text-xl text-foreground">
          Your cart is empty
        </h2>
        <p className="text-muted-foreground">
          Add items to your cart before checking out.
        </p>
        <Button onClick={() => navigate({ to: "/shop" })}>
          Browse Products
        </Button>
      </div>
    );
  }

  function validate(): boolean {
    const newErrors: Partial<ShippingForm> = {};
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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const shippingAddress = [
      form.address1,
      form.address2,
      form.city,
      form.state,
      form.zip,
      form.country,
    ]
      .filter(Boolean)
      .join(", ");

    try {
      // First create the order in the backend
      const orderId = await createOrder.mutateAsync({
        items: items.map((item) => ({
          productId: item.productId,
          name: item.name,
          price: item.price,
          quantity: BigInt(item.quantity),
        })),
        total: orderTotal,
        shippingAddress,
        customerEmail: form.email,
      });

      // Then redirect to Stripe checkout
      const shoppingItems = items.map((item) => ({
        currency: "usd",
        productName: item.name,
        productDescription: `Size: ${item.size}`,
        priceInCents: Math.round(item.price * 100),
        quantity: item.quantity,
      }));

      const session = await createCheckoutSession.mutateAsync(shoppingItems);
      if (!session?.url) throw new Error("Stripe session missing url");

      clearCart();
      // Store orderId so we can show it after redirect
      sessionStorage.setItem("pureessence_last_order", orderId);
      window.location.href = session.url;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong";
      toast.error("Checkout failed", { description: message });
    }
  }

  function field(
    id: keyof ShippingForm,
    label: string,
    props?: Partial<React.InputHTMLAttributes<HTMLInputElement>>,
  ) {
    return (
      <div className="space-y-1.5">
        <Label htmlFor={id} className="text-sm font-medium text-foreground">
          {label}
          {props?.required !== false && (
            <span className="text-destructive ml-0.5">*</span>
          )}
        </Label>
        <Input
          id={id}
          value={form[id]}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, [id]: e.target.value }));
            if (errors[id]) setErrors((prev) => ({ ...prev, [id]: undefined }));
          }}
          onBlur={() => validate()}
          className={
            errors[id]
              ? "border-destructive focus-visible:ring-destructive"
              : ""
          }
          data-ocid={`checkout-field-${id}`}
          {...props}
        />
        {errors[id] && (
          <p className="text-xs text-destructive flex items-center gap-1">
            <AlertCircle className="h-3 w-3" />
            {errors[id]}
          </p>
        )}
      </div>
    );
  }

  const isLoading = createOrder.isPending || createCheckoutSession.isPending;

  return (
    <div className="bg-background min-h-screen">
      {/* Page header */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-10">
          <h1 className="font-display font-bold text-3xl text-foreground">
            Checkout
          </h1>
          <p className="text-muted-foreground mt-1">
            Complete your order securely
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 md:py-12">
        <form onSubmit={handleSubmit} noValidate>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
            {/* Left: Shipping form */}
            <div className="lg:col-span-3 space-y-8">
              {/* Shipping Info */}
              <div className="bg-card border border-border rounded-xl p-6 space-y-5">
                <h2 className="font-display font-semibold text-lg text-foreground">
                  Shipping Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    {field("fullName", "Full Name", {
                      placeholder: "Jane Smith",
                      autoComplete: "name",
                      required: true,
                    })}
                  </div>
                  {field("email", "Email Address", {
                    type: "email",
                    placeholder: "jane@example.com",
                    autoComplete: "email",
                    required: true,
                  })}
                  {field("phone", "Phone Number", {
                    type: "tel",
                    placeholder: "+1 (555) 000-0000",
                    autoComplete: "tel",
                    required: true,
                  })}
                  <div className="sm:col-span-2">
                    {field("address1", "Address Line 1", {
                      placeholder: "123 Main St",
                      autoComplete: "address-line1",
                      required: true,
                    })}
                  </div>
                  <div className="sm:col-span-2">
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="address2"
                        className="text-sm font-medium text-foreground"
                      >
                        Address Line 2{" "}
                        <span className="text-muted-foreground font-normal">
                          (optional)
                        </span>
                      </Label>
                      <Input
                        id="address2"
                        value={form.address2}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            address2: e.target.value,
                          }))
                        }
                        placeholder="Apt, suite, unit, etc."
                        autoComplete="address-line2"
                        data-ocid="checkout-field-address2"
                      />
                    </div>
                  </div>
                  {field("city", "City", {
                    placeholder: "New York",
                    autoComplete: "address-level2",
                    required: true,
                  })}
                  {field("state", "State / Province", {
                    placeholder: "NY",
                    autoComplete: "address-level1",
                    required: true,
                  })}
                  {field("zip", "ZIP / Postal Code", {
                    placeholder: "10001",
                    autoComplete: "postal-code",
                    required: true,
                  })}
                  {field("country", "Country", {
                    placeholder: "United States",
                    autoComplete: "country-name",
                    required: true,
                  })}
                </div>
              </div>

              {/* Payment section */}
              <div className="bg-card border border-border rounded-xl p-6 space-y-4">
                <h2 className="font-display font-semibold text-lg text-foreground">
                  Payment
                </h2>
                <div className="flex items-start gap-3 bg-primary/5 border border-primary/20 rounded-lg p-4">
                  <Lock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Secure payment via Stripe
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      You'll be securely redirected to Stripe to complete your
                      payment. We accept Visa, Mastercard, Amex, and more.
                    </p>
                  </div>
                </div>
                <div className="flex gap-2 items-center">
                  {["Visa", "MC", "Amex", "Discover"].map((card) => (
                    <span
                      key={card}
                      className="px-2.5 py-1 bg-muted rounded text-xs font-medium text-muted-foreground border border-border"
                    >
                      {card}
                    </span>
                  ))}
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={isLoading}
                data-ocid="checkout-submit"
              >
                <Lock className="h-4 w-4 mr-2" />
                {isLoading
                  ? "Processing…"
                  : `Pay $${orderTotal.toFixed(2)} Securely`}
              </Button>
            </div>

            {/* Right: Order summary */}
            <div className="lg:col-span-2">
              <OrderSummaryPanel
                items={items}
                cartTotal={cartTotal}
                shipping={shipping}
                tax={tax}
                orderTotal={orderTotal}
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
