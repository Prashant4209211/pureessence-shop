import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";
import type { Product } from "../types/product";
import { StarRating } from "./StarRating";

interface ProductCardProps {
  product: Product;
  averageRating?: number;
  reviewCount?: number;
}

export function ProductCard({
  product,
  averageRating,
  reviewCount,
}: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      size: product.sizes[0] ?? "Standard",
      quantity: 1,
      imageUrl: product.imageUrl,
    });
    toast.success(`${product.name} added to cart`);
  };

  return (
    <Card className="group overflow-hidden border border-border hover:border-primary/30 transition-smooth hover:shadow-elevated cursor-pointer h-full flex flex-col">
      <Link
        to="/product/$id"
        params={{ id: product.id }}
        className="flex-1 flex flex-col"
      >
        <div className="relative overflow-hidden h-56 bg-muted">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "/assets/images/placeholder.svg";
            }}
          />
          {product.featured && (
            <Badge className="absolute top-3 left-3 bg-[oklch(var(--accent))] text-[oklch(var(--accent-foreground))] border-0 text-xs">
              Featured
            </Badge>
          )}
          <Badge
            variant="secondary"
            className="absolute top-3 right-3 text-xs capitalize"
          >
            {product.category}
          </Badge>
        </div>

        <CardContent className="p-4 flex-1 flex flex-col gap-2">
          {averageRating !== undefined && (
            <StarRating
              rating={averageRating}
              size="sm"
              showCount={true}
              count={reviewCount}
            />
          )}
          <h3 className="font-display font-semibold text-foreground text-base leading-snug line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-2 flex-1 leading-relaxed">
            {product.description}
          </p>
          <div className="flex items-center justify-between pt-2 mt-auto">
            <span className="font-display font-bold text-lg text-foreground">
              ${product.price.toFixed(2)}
            </span>
            <Button
              size="sm"
              variant="default"
              className="gap-1.5 text-xs"
              onClick={handleAddToCart}
              data-ocid="product-card-add-to-cart"
              aria-label={`Add ${product.name} to cart`}
            >
              <ShoppingCart className="h-3.5 w-3.5" />
              Add to Cart
            </Button>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
