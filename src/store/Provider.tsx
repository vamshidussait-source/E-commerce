"use client";

import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "./index";

interface StoreProviderProps {
  children: React.ReactNode;
}

/**
 * Client-side Redux provider with persistence.
 * PersistGate delays rendering until cart/wishlist are rehydrated from localStorage.
 */
export default function StoreProvider({ children }: StoreProviderProps) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  );
}
