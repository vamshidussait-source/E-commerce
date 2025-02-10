import type { CartItem } from "./cart";

export type OrderStatus = "Processing" | "Delivered" | "Cancelled" | "Shipped";

export interface Order {
  id: string;
  userId: string;
  date: string;
  status: OrderStatus;
  total: number;
  items: number;
  lineItems: CartItem[];
}
