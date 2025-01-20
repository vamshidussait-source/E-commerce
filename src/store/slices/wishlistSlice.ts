import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "@/types/product";
interface WishlistSliceState {
  items: Product[];
}

const initialState: WishlistSliceState = {
  items: [],
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    addToWishlist(state, action: PayloadAction<Product>) {
      const exists = state.items.some(
        (item) => item.id === action.payload.id
      );
      if (!exists) {
        state.items.push(action.payload);
      }
    },
    removeFromWishlist(state, action: PayloadAction<number>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    toggleWishlist(state, action: PayloadAction<Product>) {
      const index = state.items.findIndex(
        (item) => item.id === action.payload.id
      );
      if (index >= 0) {
        state.items.splice(index, 1);
      } else {
        state.items.push(action.payload);
      }
    },
    clearWishlist(state) {
      state.items = [];
    },
  },
});

export const {
  addToWishlist,
  removeFromWishlist,
  toggleWishlist,
  clearWishlist,
} = wishlistSlice.actions;

type WishlistRootState = { wishlist: WishlistSliceState };

export const selectIsInWishlist =
  (productId: number) =>
  (state: WishlistRootState): boolean =>
    state.wishlist.items.some((item) => item.id === productId);

export const selectWishlistCount = (state: WishlistRootState): number =>
  state.wishlist.items.length;

export default wishlistSlice.reducer;
