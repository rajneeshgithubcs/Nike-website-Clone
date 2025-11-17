import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: JSON.parse(localStorage.getItem("wishlist")) || [],
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    toggleWishlist: (state, action) => {
      const product = action.payload;

      const exists = state.items.find((item) => item.id === product.id);

      if (exists) {
        // Remove from wishlist
        state.items = state.items.filter((item) => item.id !== product.id);
      } else {
        // Add to wishlist
        state.items.push(product);
      }

      // Save to localStorage
      localStorage.setItem("wishlist", JSON.stringify(state.items));
    },

    // Clear the wishlist (optional)
    clearWishlist: (state) => {
      state.items = [];
      localStorage.removeItem("wishlist");
    },
  },
});

export const { toggleWishlist, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
