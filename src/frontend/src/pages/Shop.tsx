import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { LayoutGrid, SlidersHorizontal } from "lucide-react";
import { useMemo } from "react";
import { ProductCategory } from "../backend.d";
import { ProductCardSkeleton } from "../components/LoadingSpinner";
import { ProductCard } from "../components/ProductCard";
import { SectionHeader } from "../components/SectionHeader";
import { useProducts } from "../hooks/use-products";
import type { Product } from "../types/product";

type SortOption = "price-asc" | "price-desc" | "name-az";
type FilterCategory = "all" | ProductCategory;

const CATEGORIES: { label: string; value: FilterCategory }[] = [
  { label: "All Products", value: "all" },
  { label: "Oils", value: ProductCategory.Oils },
  { label: "FMCG", value: ProductCategory.FMCG },
];

const SORT_OPTIONS: { label: string; value: SortOption }[] = [
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Name: A–Z", value: "name-az" },
];

function filterProducts(
  products: Product[],
  category: FilterCategory,
): Product[] {
  if (category === "all") return products;
  return products.filter((p) => p.category === category);
}

function sortProducts(products: Product[], sort: SortOption): Product[] {
  return [...products].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    return a.name.localeCompare(b.name);
  });
}

export default function ShopPage() {
  const navigate = useNavigate({ from: "/shop" });
  const search = useSearch({ from: "/shop" }) as {
    category?: string;
    sort?: string;
  };

  const activeCategory = (search.category as FilterCategory) ?? "all";
  const activeSort = (search.sort as SortOption) ?? "price-asc";

  const { data: products, isLoading } = useProducts();

  const displayed = useMemo(() => {
    const base = products ?? [];
    const filtered = filterProducts(base, activeCategory);
    return sortProducts(filtered, activeSort);
  }, [products, activeCategory, activeSort]);

  function setCategory(value: FilterCategory) {
    navigate({
      search: (prev: Record<string, string>) => ({
        ...prev,
        category: value,
        sort: activeSort,
      }),
    });
  }

  function setSort(value: SortOption) {
    navigate({
      search: (prev: Record<string, string>) => ({
        ...prev,
        category: activeCategory,
        sort: value,
      }),
    });
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <SectionHeader
            title="Our Products"
            subtitle="Discover our range of premium oils and FMCG essentials"
            accent
          />
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Filters + Sort Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          {/* Category Filter Tabs */}
          <div className="flex items-center gap-2 flex-wrap">
            <SlidersHorizontal className="h-4 w-4 text-muted-foreground shrink-0" />
            {CATEGORIES.map(({ label, value }) => {
              const isActive = activeCategory === value;
              return (
                <Button
                  key={value}
                  size="sm"
                  variant={isActive ? "default" : "outline"}
                  className="transition-smooth"
                  onClick={() => setCategory(value)}
                  data-ocid={`filter-cat-${value}`}
                  aria-pressed={isActive}
                >
                  {label}
                </Button>
              );
            })}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 shrink-0">
            <LayoutGrid className="h-4 w-4 text-muted-foreground" />
            <Select
              value={activeSort}
              onValueChange={(v) => setSort(v as SortOption)}
            >
              <SelectTrigger
                className="w-48 h-9 text-sm"
                data-ocid="sort-select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SORT_OPTIONS.map(({ label, value }) => (
                  <SelectItem key={value} value={value} className="text-sm">
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Result count + active filter badge */}
        {!isLoading && (
          <div className="flex items-center gap-2 mb-6">
            <span className="text-sm text-muted-foreground">
              {displayed.length} product{displayed.length !== 1 ? "s" : ""}
              {activeCategory !== "all" && " in"}
            </span>
            {activeCategory !== "all" && (
              <Badge variant="secondary" className="capitalize text-xs">
                {activeCategory}
              </Badge>
            )}
          </div>
        )}

        {/* Product Grid */}
        {isLoading ? (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            aria-label="Loading products"
            data-ocid="shop-loading"
          >
            {(["s1", "s2", "s3", "s4", "s5"] as const).map((key) => (
              <ProductCardSkeleton key={key} />
            ))}
          </div>
        ) : displayed.length > 0 ? (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            data-ocid="shop-product-grid"
          >
            {displayed.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          /* Empty state */
          <div
            className="flex flex-col items-center justify-center py-24 gap-4 text-center"
            data-ocid="shop-empty-state"
          >
            <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center">
              <LayoutGrid className="h-9 w-9 text-muted-foreground" />
            </div>
            <h3 className="font-display font-semibold text-xl text-foreground">
              No products found
            </h3>
            <p className="text-muted-foreground text-sm max-w-xs">
              We couldn't find any products in this category. Try selecting a
              different filter.
            </p>
            <Button
              variant="outline"
              onClick={() => setCategory("all")}
              data-ocid="shop-empty-reset"
            >
              View All Products
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
