import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  Product as BackendProduct,
  Review as BackendReview,
} from "../backend.d";
import type { Product, Review } from "../types/product";

function mapProduct(p: BackendProduct): Product {
  return {
    id: p.id,
    name: p.name,
    category: p.category,
    description: p.description,
    ingredients: p.ingredients ?? undefined,
    usageInstructions: p.usageInstructions,
    price: p.price,
    sizes: p.sizes,
    imageUrl: p.imageUrl,
    featured: p.featured,
  };
}

function mapReview(r: BackendReview): Review {
  return {
    id: r.id,
    productId: r.productId,
    reviewerName: r.reviewerName,
    rating: Number(r.rating),
    comment: r.comment,
    date: Number(r.date),
  };
}

export function useProducts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getProducts();
      return result.map(mapProduct);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFeaturedProducts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Product[]>({
    queryKey: ["products", "featured"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getFeaturedProducts();
      return result.map(mapProduct);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProduct(id: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Product | null>({
    queryKey: ["products", id],
    queryFn: async () => {
      if (!actor) return null;
      const result = await actor.getProduct(id);
      return result ? mapProduct(result) : null;
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useProductReviews(productId: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Review[]>({
    queryKey: ["reviews", productId],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getProductReviews(productId);
      return result.map(mapReview);
    },
    enabled: !!actor && !isFetching && !!productId,
  });
}
