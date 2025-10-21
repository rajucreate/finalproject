// src/features/cart/cartSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: {}, // { [id]: { id, name, price, image, qty } }
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const p = action.payload; // { id, name, price, image }
      const existing = state.items[p.id];
      if (existing) existing.qty += 1;
      else state.items[p.id] = { ...p, qty: 1 };
    },
    increment(state, action) {
      const id = action.payload;
      if (state.items[id]) state.items[id].qty += 1;
    },
    decrement(state, action) {
      const id = action.payload;
      const it = state.items[id];
      if (!it) return;
      it.qty -= 1;
      if (it.qty <= 0) delete state.items[id];
    },
    removeItem(state, action) {
      delete state.items[action.payload];
    },
    clearCart(state) {
      state.items = {};
    },
  },
});

export const { addToCart, increment, decrement, removeItem, clearCart } = cartSlice.actions;

// Selectors
export const selectCartArray = (state) => Object.values(state.cart.items);
export const selectCartCount = (state) =>
  Object.values(state.cart.items).reduce((n, it) => n + it.qty, 0);
export const selectCartTotal = (state) =>
  Object.values(state.cart.items).reduce((sum, it) => sum + it.qty * it.price, 0);

export default cartSlice.reducer;
