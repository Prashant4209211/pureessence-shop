import { c as createLucideIcon, j as jsxRuntimeExports, h as cn, k as useCart, L as Link, B as Badge, a as Button, l as ShoppingCart, u as ue } from "./index-BI22SEds.js";
import { u as useActor, a as useQuery, c as createActor } from "./backend-9wIc2dwm.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode);
function Card({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card",
      className: cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        className
      ),
      ...props
    }
  );
}
function CardContent({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card-content",
      className: cn("px-6", className),
      ...props
    }
  );
}
const sizeMap = {
  sm: "h-3 w-3",
  md: "h-4 w-4",
  lg: "h-5 w-5"
};
const STAR_LABELS = ["one", "two", "three", "four", "five"];
function StarRating({
  rating,
  max = 5,
  size = "md",
  showCount = false,
  count,
  className
}) {
  const starSize = sizeMap[size];
  const stars = STAR_LABELS.slice(0, max);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("flex items-center gap-0.5", className), children: [
    stars.map((label, position) => {
      const filled = position + 1 <= Math.round(rating);
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        Star,
        {
          "aria-hidden": "true",
          className: cn(
            starSize,
            filled ? "fill-[oklch(var(--accent))] text-[oklch(var(--accent))]" : "fill-transparent text-muted-foreground/40"
          )
        },
        label
      );
    }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "sr-only", children: [
      rating,
      " out of ",
      max,
      " stars"
    ] }),
    showCount && count !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-1 text-xs text-muted-foreground", children: [
      "(",
      count,
      ")"
    ] })
  ] });
}
function ProductCard({
  product,
  averageRating,
  reviewCount
}) {
  const { addToCart } = useCart();
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      size: product.sizes[0] ?? "Standard",
      quantity: 1,
      imageUrl: product.imageUrl
    });
    ue.success(`${product.name} added to cart`);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "group overflow-hidden border border-border hover:border-primary/30 transition-smooth hover:shadow-elevated cursor-pointer h-full flex flex-col", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: "/product/$id",
      params: { id: product.id },
      className: "flex-1 flex flex-col",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden h-56 bg-muted", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: product.imageUrl,
              alt: product.name,
              className: "w-full h-full object-cover group-hover:scale-105 transition-smooth",
              onError: (e) => {
                e.target.src = "/assets/images/placeholder.svg";
              }
            }
          ),
          product.featured && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "absolute top-3 left-3 bg-[oklch(var(--accent))] text-[oklch(var(--accent-foreground))] border-0 text-xs", children: "Featured" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "secondary",
              className: "absolute top-3 right-3 text-xs capitalize",
              children: product.category
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 flex-1 flex flex-col gap-2", children: [
          averageRating !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            StarRating,
            {
              rating: averageRating,
              size: "sm",
              showCount: true,
              count: reviewCount
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base leading-snug line-clamp-2 group-hover:text-primary transition-colors", children: product.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm line-clamp-2 flex-1 leading-relaxed", children: product.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-2 mt-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-lg text-foreground", children: [
              "$",
              product.price.toFixed(2)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: "default",
                className: "gap-1.5 text-xs",
                onClick: handleAddToCart,
                "data-ocid": "product-card-add-to-cart",
                "aria-label": `Add ${product.name} to cart`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "h-3.5 w-3.5" }),
                  "Add to Cart"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
function mapProduct(p) {
  return {
    id: p.id,
    name: p.name,
    category: p.category,
    description: p.description,
    ingredients: p.ingredients ?? void 0,
    usageInstructions: p.usageInstructions,
    price: p.price,
    sizes: p.sizes,
    imageUrl: p.imageUrl,
    featured: p.featured
  };
}
function mapReview(r) {
  return {
    id: r.id,
    productId: r.productId,
    reviewerName: r.reviewerName,
    rating: Number(r.rating),
    comment: r.comment,
    date: Number(r.date)
  };
}
function useProducts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getProducts();
      return result.map(mapProduct);
    },
    enabled: !!actor && !isFetching
  });
}
function useFeaturedProducts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["products", "featured"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getFeaturedProducts();
      return result.map(mapProduct);
    },
    enabled: !!actor && !isFetching
  });
}
function useProduct(id) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["products", id],
    queryFn: async () => {
      if (!actor) return null;
      const result = await actor.getProduct(id);
      return result ? mapProduct(result) : null;
    },
    enabled: !!actor && !isFetching && !!id
  });
}
function useProductReviews(productId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["reviews", productId],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getProductReviews(productId);
      return result.map(mapReview);
    },
    enabled: !!actor && !isFetching && !!productId
  });
}
export {
  Card as C,
  ProductCard as P,
  StarRating as S,
  useProducts as a,
  useProduct as b,
  useProductReviews as c,
  Star as d,
  CardContent as e,
  useFeaturedProducts as u
};
