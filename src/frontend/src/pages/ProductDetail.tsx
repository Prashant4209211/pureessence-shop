import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link, useParams } from "@tanstack/react-router";
import {
  ChevronRight,
  Minus,
  Plus,
  ShoppingCart,
  Star,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { ProductCard } from "../components/ProductCard";
import { SectionHeader } from "../components/SectionHeader";
import { StarRating } from "../components/StarRating";
import { useCart } from "../context/CartContext";
import {
  useProduct,
  useProductReviews,
  useProducts,
} from "../hooks/use-products";

export default function ProductDetailPage() {
  const { id } = useParams({ from: "/product/$id" });
  const { data: product, isLoading } = useProduct(id);
  const { data: reviews = [] } = useProductReviews(id);
  const { data: allProducts = [] } = useProducts();
  const { addToCart } = useCart();

  const [selectedSize, setSelectedSize] = useState<string>("");
  const [quantity, setQuantity] = useState(1);

  const relatedProducts = allProducts
    .filter((p) => p.category === product?.category && p.id !== id)
    .slice(0, 3);

  const averageRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : 0;

  const resolvedSize = selectedSize || (product?.sizes[0] ?? "Standard");

  const handleAddToCart = () => {
    if (!product) return;
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      size: resolvedSize,
      quantity,
      imageUrl: product.imageUrl,
    });
    toast.success(
      `${product.name} (${resolvedSize}) × ${quantity} added to cart`,
    );
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <LoadingSpinner size="lg" label="Loading product..." />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h2 className="font-display text-2xl font-bold text-foreground mb-4">
          Product not found
        </h2>
        <p className="text-muted-foreground mb-8">
          This product may have been removed or doesn&apos;t exist.
        </p>
        <Button asChild>
          <Link to="/shop">Back to Shop</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-background">
      {/* Breadcrumb */}
      <div className="bg-muted/40 border-b border-border">
        <div className="container mx-auto px-4 py-3">
          <nav
            className="flex items-center gap-1 text-sm text-muted-foreground"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/shop" className="hover:text-primary transition-colors">
              Shop
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium truncate max-w-[200px]">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      {/* Product hero */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden ring-2 ring-[oklch(var(--accent)/0.35)] ring-offset-4 ring-offset-background shadow-elevated aspect-square bg-muted">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "/assets/images/placeholder.svg";
                }}
              />
              {product.featured && (
                <Badge className="absolute top-4 left-4 bg-[oklch(var(--accent))] text-[oklch(var(--accent-foreground))] border-0">
                  Featured
                </Badge>
              )}
            </div>
            {/* Terracotta accent bar */}
            <div className="absolute -bottom-2 left-8 right-8 h-1 rounded-full bg-[oklch(var(--accent)/0.4)]" />
          </motion.div>

          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-5"
          >
            {/* Category + rating row */}
            <div className="flex items-center gap-3 flex-wrap">
              <Badge
                variant="secondary"
                className="capitalize text-sm px-3 py-1"
                data-ocid="product-category-badge"
              >
                {product.category}
              </Badge>
              {reviews.length > 0 && (
                <div className="flex items-center gap-1.5">
                  <StarRating rating={averageRating} size="sm" />
                  <span className="text-sm text-muted-foreground">
                    {averageRating.toFixed(1)} ({reviews.length}{" "}
                    {reviews.length === 1 ? "review" : "reviews"})
                  </span>
                </div>
              )}
            </div>

            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground leading-tight">
              {product.name}
            </h1>

            <p className="text-muted-foreground leading-relaxed text-base">
              {product.description}
            </p>

            {/* Price */}
            <div className="flex items-baseline gap-2">
              <span
                className="font-display text-4xl font-bold text-[oklch(var(--primary))]"
                data-ocid="product-price"
              >
                ${product.price.toFixed(2)}
              </span>
              <span className="text-sm text-muted-foreground">/ unit</span>
            </div>

            <Separator />

            {/* Size selector */}
            {product.sizes.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-semibold text-foreground">
                  Size / Volume
                </p>
                <div className="flex flex-wrap gap-2" aria-label="Select size">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      data-ocid="product-size-selector"
                      className={`px-4 py-2 rounded-lg border text-sm font-medium transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        resolvedSize === size
                          ? "border-primary bg-primary text-primary-foreground shadow-sm"
                          : "border-border bg-card text-foreground hover:border-primary/60 hover:bg-muted"
                      }`}
                      aria-pressed={resolvedSize === size}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity selector */}
            <div className="space-y-2">
              <p className="text-sm font-semibold text-foreground">Quantity</p>
              <div className="flex items-center w-fit border border-border rounded-lg overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                  data-ocid="product-quantity-decrease"
                  className="flex items-center justify-center h-10 w-10 bg-card hover:bg-muted transition-smooth disabled:opacity-40 disabled:cursor-not-allowed border-r border-border"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span
                  className="flex items-center justify-center h-10 w-12 bg-card font-semibold text-sm text-foreground"
                  aria-live="polite"
                  aria-label={`Quantity: ${quantity}`}
                  data-ocid="product-quantity-display"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  disabled={quantity >= 10}
                  aria-label="Increase quantity"
                  data-ocid="product-quantity-increase"
                  className="flex items-center justify-center h-10 w-10 bg-card hover:bg-muted transition-smooth disabled:opacity-40 disabled:cursor-not-allowed border-l border-border"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Add to cart */}
            <Button
              size="lg"
              className="w-full gap-2 text-base font-semibold"
              onClick={handleAddToCart}
              data-ocid="product-add-to-cart"
            >
              <ShoppingCart className="h-5 w-5" />
              Add to Cart — ${(product.price * quantity).toFixed(2)}
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              Free shipping on orders over $50 · Easy 30-day returns
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tabs: Description / Ingredients / Usage */}
      <section className="bg-muted/30 border-y border-border py-12">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="description" className="w-full">
            <TabsList
              className="mb-8 w-full max-w-lg mx-auto grid grid-cols-3"
              data-ocid="product-tabs"
            >
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="ingredients">Ingredients</TabsTrigger>
              <TabsTrigger value="usage">Usage</TabsTrigger>
            </TabsList>

            <div className="max-w-3xl mx-auto">
              <TabsContent
                value="description"
                className="text-foreground leading-relaxed space-y-4"
              >
                <p className="text-base text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                  {[
                    { label: "Category", value: product.category },
                    {
                      label: "Available Sizes",
                      value: product.sizes.join(", "),
                    },
                    { label: "Price", value: `$${product.price.toFixed(2)}` },
                  ].map(({ label, value }) => (
                    <div
                      key={label}
                      className="bg-card rounded-xl p-4 border border-border"
                    >
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                        {label}
                      </p>
                      <p className="font-semibold text-foreground capitalize text-sm">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="ingredients" className="space-y-4">
                <p className="text-sm text-muted-foreground uppercase tracking-widest font-semibold mb-3">
                  Full Ingredients List
                </p>
                {product.ingredients ? (
                  <>
                    <div className="bg-card border border-border rounded-xl p-6">
                      <p className="text-base text-foreground leading-relaxed">
                        {product.ingredients}
                      </p>
                    </div>
                    <p className="text-xs text-muted-foreground italic">
                      * All ingredients are carefully sourced and quality
                      tested.
                    </p>
                  </>
                ) : (
                  <div className="bg-card border border-border rounded-xl p-6 text-center">
                    <p className="text-muted-foreground text-sm">
                      No ingredient information available for this product.
                    </p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="usage" className="space-y-4">
                <p className="text-sm text-muted-foreground uppercase tracking-widest font-semibold mb-3">
                  How to Use
                </p>
                <div className="bg-card border border-border rounded-xl p-6">
                  <p className="text-base text-foreground leading-relaxed whitespace-pre-line">
                    {product.usageInstructions}
                  </p>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {/* Average rating summary */}
            <div className="flex flex-col sm:flex-row items-center gap-8 bg-card border border-border rounded-2xl p-8 mb-10 shadow-subtle">
              <div className="text-center flex-shrink-0">
                <p
                  className="font-display text-6xl font-bold text-foreground"
                  data-ocid="reviews-average-rating"
                >
                  {reviews.length > 0 ? averageRating.toFixed(1) : "—"}
                </p>
                <StarRating
                  rating={averageRating}
                  size="lg"
                  className="justify-center mt-2"
                />
                <p className="text-sm text-muted-foreground mt-1">
                  {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
                </p>
              </div>
              <Separator
                orientation="vertical"
                className="hidden sm:block h-20"
              />
              <div className="flex-1 space-y-2 w-full">
                {[5, 4, 3, 2, 1].map((star) => {
                  const count = reviews.filter(
                    (r) => Math.round(r.rating) === star,
                  ).length;
                  const pct =
                    reviews.length > 0 ? (count / reviews.length) * 100 : 0;
                  return (
                    <div key={star} className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground w-4 text-right">
                        {star}
                      </span>
                      <Star className="h-3 w-3 fill-[oklch(var(--accent))] text-[oklch(var(--accent))]" />
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[oklch(var(--accent))] rounded-full transition-smooth"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground w-4">
                        {count}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <SectionHeader
              title="Customer Reviews"
              subtitle="Real feedback from our community"
              align="left"
              className="mb-8"
            />

            {reviews.length === 0 ? (
              <div
                className="text-center py-16 bg-muted/30 rounded-2xl border border-border"
                data-ocid="reviews-empty-state"
              >
                <Star className="h-10 w-10 text-muted-foreground/40 mx-auto mb-3" />
                <p className="font-semibold text-foreground mb-1">
                  No reviews yet
                </p>
                <p className="text-sm text-muted-foreground">
                  Be the first to review this product.
                </p>
              </div>
            ) : (
              <div className="space-y-5" data-ocid="reviews-list">
                {reviews.map((review, index) => (
                  <motion.div
                    key={review.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08, duration: 0.4 }}
                  >
                    <Card className="border border-border bg-card shadow-none hover:shadow-subtle transition-smooth">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0 h-10 w-10 rounded-full bg-[oklch(var(--primary)/0.12)] flex items-center justify-center">
                            <User className="h-5 w-5 text-[oklch(var(--primary))]" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                              <p className="font-semibold text-foreground text-sm">
                                {review.reviewerName}
                              </p>
                              <time
                                dateTime={new Date(review.date).toISOString()}
                                className="text-xs text-muted-foreground"
                              >
                                {new Date(review.date).toLocaleDateString(
                                  "en-US",
                                  {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                  },
                                )}
                              </time>
                            </div>
                            <StarRating
                              rating={review.rating}
                              size="sm"
                              className="mb-2"
                            />
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {review.comment}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="bg-muted/30 border-t border-border py-16">
          <div className="container mx-auto px-4">
            <SectionHeader
              title="You Might Also Like"
              subtitle="Other products from the same collection"
              align="center"
              accent
              className="mb-10"
            />
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              data-ocid="related-products-list"
            >
              {relatedProducts.map((p, index) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                >
                  <ProductCard product={p} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
