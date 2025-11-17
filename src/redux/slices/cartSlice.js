import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  totalQuantity: 0,
  totalPrice: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;

      // FIX: unique key by id + size
      const existing = state.items.find(
        (item) => item.id === product.id && item.size === product.size
      );

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({
          ...product,
          quantity: product.quantity ? product.quantity : 1,
        });
      }

      state.totalQuantity = state.items.reduce((sum, i) => sum + i.quantity, 0);
      state.totalPrice = state.items.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
      );
    },

    updateItemSize: (state, action) => {
      const { id, oldSize, newSize } = action.payload;

      const existing = state.items.find(
        (item) => item.id === id && item.size === oldSize
      );

      if (!existing) return;

      // check if same product with new size already exists
      const duplicate = state.items.find(
        (item) => item.id === id && item.size === newSize
      );

      if (duplicate) {
        // merge quantities
        duplicate.quantity += existing.quantity;

        // remove old item
        state.items = state.items.filter(
          (item) => !(item.id === id && item.size === oldSize)
        );
      } else {
        existing.size = newSize; // just update size
      }

      state.totalQuantity = state.items.reduce((sum, i) => sum + i.quantity, 0);
      state.totalPrice = state.items.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
      );
    },

    removeFromCart: (state, action) => {
      const { id, size } = action.payload;

      const existing = state.items.find(
        (item) => item.id === id && item.size === size
      );

      if (existing) {
        if (existing.quantity > 1) {
          existing.quantity -= 1;
        } else {
          state.items = state.items.filter(
            (item) => !(item.id === id && item.size === size)
          );
        }
      }

      state.totalQuantity = state.items.reduce((sum, i) => sum + i.quantity, 0);
      state.totalPrice = state.items.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
      );
    },

    deleteItem: (state, action) => {
      const { id, size } = action.payload;

      state.items = state.items.filter(
        (item) => !(item.id === id && item.size === size)
      );

      state.totalQuantity = state.items.reduce((sum, i) => sum + i.quantity, 0);
      state.totalPrice = state.items.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
      );
    },

    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  deleteItem,
  clearCart,
  updateItemSize,
} = cartSlice.actions;

export default cartSlice.reducer;
