import type { OrderStatus, ProductCategory } from "../backend.d";

export type { ProductCategory, OrderStatus };

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  ingredients?: string;
  usageInstructions: string;
  price: number;
  sizes: string[];
  imageUrl: string;
  featured: boolean;
}

export interface Review {
  id: string;
  productId: string;
  reviewerName: string;
  rating: number;
  comment: string;
  date: number;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  shippingAddress: string;
  customerEmail: string;
  status: OrderStatus;
  createdAt: number;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  size: string;
  quantity: number;
  imageUrl: string;
}
