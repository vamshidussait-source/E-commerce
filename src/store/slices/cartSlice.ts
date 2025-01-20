import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "@/types/product";
import type { CartItem } from "@/types/cart";
import { SHIPPING_COST, TAX_RATE } from "@/utils/currency";
interface CartSliceState {
  items: CartItem[];
}

const initialState: CartSliceState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<Product>) {
      const existing = state.items.find(
        (item) => item.product.id === action.payload.id,
      );
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ product: action.payload, quantity: 1 });
      }
    },
    removeFromCart(state, action: PayloadAction<number>) {
      state.items = state.items.filter(
        (item) => item.product.id !== action.payload,
      );
    },
    increaseQuantity(state, action: PayloadAction<number>) {
      const item = state.items.find(
        (item) => item.product.id === action.payload,
      );
      if (item && item.quantity < item.product.stock) {
        item.quantity += 1;
      }
    },
    decreaseQuantity(state, action: PayloadAction<number>) {
      const item = state.items.find(
        (item) => item.product.id === action.payload,
      );
      if (item) {
        if (item.quantity <= 1) {
          state.items = state.items.filter(
            (i) => i.product.id !== action.payload,
          );
        } else {
          item.quantity -= 1;
        }
      }
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = cartSlice.actions;

/** Sum of all line items before tax and shipping */
type CartRootState = { cart: CartSliceState };

export const selectCartSubtotal = (state: CartRootState): number =>
  state.cart.items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

/** Tax amount based on subtotal */
export const selectCartTax = (state: CartRootState): number =>
  selectCartSubtotal(state) * TAX_RATE;

/** Final total including subtotal, tax, and flat shipping */
export const selectCartTotal = (state: CartRootState): number => {
  const subtotal = selectCartSubtotal(state);
  if (subtotal === 0) return 0;
  return subtotal + selectCartTax(state) + SHIPPING_COST;
};

export const selectCartItemCount = (state: CartRootState): number =>
  state.cart.items.reduce((count, item) => count + item.quantity, 0);

export const selectCartItems = (state: CartRootState): CartItem[] =>
  state.cart.items;

export default cartSlice.reducer;
