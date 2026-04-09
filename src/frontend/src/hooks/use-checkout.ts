import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { Order, OrderItem } from "../backend.d";

export type CheckoutSession = {
  id: string;
  url: string;
};

export type CreateOrderInput = {
  items: OrderItem[];
  total: number;
  shippingAddress: string;
  customerEmail: string;
};

export type StripeShoppingItem = {
  currency: string;
  productName: string;
  productDescription: string;
  priceInCents: number;
  quantity: number;
};

export function useCreateCheckoutSession() {
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async (
      items: StripeShoppingItem[],
    ): Promise<CheckoutSession> => {
      if (!actor) throw new Error("Actor not available");
      const baseUrl = `${window.location.protocol}//${window.location.host}`;
      const successUrl = `${baseUrl}/payment-success`;
      const cancelUrl = `${baseUrl}/payment-failure`;
      const result = await (
        actor as unknown as {
          createCheckoutSession: (
            items: StripeShoppingItem[],
            successUrl: string,
            cancelUrl: string,
          ) => Promise<string>;
        }
      ).createCheckoutSession(items, successUrl, cancelUrl);
      const session = JSON.parse(result) as CheckoutSession;
      if (!session?.url) {
        throw new Error("Stripe session missing url");
      }
      return session;
    },
  });
}

export function useCreateOrder() {
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async (input: CreateOrderInput): Promise<string> => {
      if (!actor) throw new Error("Actor not available");
      return actor.createOrder(
        input.items,
        input.total,
        input.shippingAddress,
        input.customerEmail,
      );
    },
  });
}

export function useGetOrder(id: string) {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<Order | null>({
    queryKey: ["order", id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getOrder(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}
