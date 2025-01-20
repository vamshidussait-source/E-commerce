import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { Product, ProductQueryParams, SortField, SortOrder } from "@/types/product";
import type { AsyncStatus } from "@/types/api";
import {
  getProducts,
  searchProducts,
  getProductsByCategory,
} from "@/services/products";

export interface ProductsState {
  items: Product[];
  total: number;
  skip: number;
  limit: number;
  searchQuery: string;
  category: string;
  sortBy: SortField;
  order: SortOrder;
  status: AsyncStatus;
  error: string | null;
}

const initialState: ProductsState = {
  items: [],
  total: 0,
  skip: 0,
  limit: 12,
  searchQuery: "",
  category: "",
  sortBy: "title",
  order: "asc",
  status: "idle",
  error: null,
};

/** Builds query params from current filter state */
function buildParams(state: ProductsState): ProductQueryParams {
  return {
    limit: state.limit,
    skip: state.skip,
    sortBy: state.sortBy,
    order: state.order,
  };
}

/** Unified fetch that routes to search, category, or default listing */
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { getState, rejectWithValue }) => {
    const state = (getState() as { products: ProductsState }).products;
    const params = buildParams(state);

    try {
      if (state.searchQuery.trim()) {
        return await searchProducts(state.searchQuery.trim(), params);
      }
      if (state.category) {
        return await getProductsByCategory(state.category, params);
      }
      return await getProducts(params);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to fetch products";
      return rejectWithValue(message);
    }
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
      state.skip = 0;
    },
    setCategory(state, action: PayloadAction<string>) {
      state.category = action.payload;
      state.skip = 0;
    },
    setSortBy(state, action: PayloadAction<SortField>) {
      state.sortBy = action.payload;
      state.skip = 0;
    },
    setOrder(state, action: PayloadAction<SortOrder>) {
      state.order = action.payload;
      state.skip = 0;
    },
    setPage(state, action: PayloadAction<number>) {
      state.skip = action.payload * state.limit;
    },
    resetFilters(state) {
      state.searchQuery = "";
      state.category = "";
      state.sortBy = "title";
      state.order = "asc";
      state.skip = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload.products;
        state.total = action.payload.total;
        state.skip = action.payload.skip;
        state.limit = action.payload.limit;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = (action.payload as string) ?? "Something went wrong";
      });
  },
});

export const {
  setSearchQuery,
  setCategory,
  setSortBy,
  setOrder,
  setPage,
  resetFilters,
} = productsSlice.actions;

export default productsSlice.reducer;
