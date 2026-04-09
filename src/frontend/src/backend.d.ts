import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type OrderId = string;
export type ProductSize = string;
export type Timestamp = bigint;
export interface Order {
    id: OrderId;
    status: OrderStatus;
    total: number;
    createdAt: Timestamp;
    shippingAddress: string;
    items: Array<OrderItem>;
    customerEmail: string;
}
export interface OrderItem {
    name: string;
    productId: ProductId;
    quantity: bigint;
    price: number;
}
export type ReviewId = string;
export type ProductId = string;
export interface Review {
    id: ReviewId;
    date: Timestamp;
    productId: ProductId;
    reviewerName: string;
    comment: string;
    rating: bigint;
}
export interface Product {
    id: ProductId;
    featured: boolean;
    name: string;
    description: string;
    sizes: Array<ProductSize>;
    imageUrl: string;
    category: ProductCategory;
    price: number;
    usageInstructions: string;
    ingredients?: string;
}
export enum OrderStatus {
    Delivered = "Delivered",
    Cancelled = "Cancelled",
    Processing = "Processing",
    Shipped = "Shipped",
    Pending = "Pending"
}
export enum ProductCategory {
    FMCG = "FMCG",
    Oils = "Oils"
}
export interface backendInterface {
    createOrder(items: Array<OrderItem>, total: number, shippingAddress: string, customerEmail: string): Promise<OrderId>;
    getFeaturedProducts(): Promise<Array<Product>>;
    getNewsletterSubscribers(): Promise<Array<string>>;
    getOrder(id: OrderId): Promise<Order | null>;
    getProduct(id: ProductId): Promise<Product | null>;
    getProductReviews(productId: ProductId): Promise<Array<Review>>;
    getProducts(): Promise<Array<Product>>;
    submitContact(name: string, email: string, message: string): Promise<void>;
    subscribeNewsletter(email: string): Promise<void>;
}
