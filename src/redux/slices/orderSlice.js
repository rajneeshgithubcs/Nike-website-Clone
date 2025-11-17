import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = "http://localhost:8080/api/orders";

// --------------------------------------------------
// PLACE ORDER  ✅ FIXED — send full item details
// --------------------------------------------------
export const placeOrder = createAsyncThunk(
  "orders/placeOrder",
  async ({ items, token }, { rejectWithValue }) => {
    try {
      const formattedItems = items.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        quantity: item.quantity,
        size: item.size,
      }));

      const res = await fetch(`${API_URL}/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ items: formattedItems }),
      });

      if (!res.ok) throw new Error("Failed to place order");

      return await res.json();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// --------------------------------------------------
// FETCH ORDERS — works fine
// --------------------------------------------------
export const fetchOrders = createAsyncThunk(
  "orders/fetchOrders",
  async (token, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API_URL}/my-orders`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Failed to load orders");

      return await res.json();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// --------------------------------------------------
// SLICE
// --------------------------------------------------
const orderSlice = createSlice({
  name: "orders",
  initialState: {
    orders: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // ---------------------
      // PLACE ORDER
      // ---------------------
      .addCase(placeOrder.pending, (state) => {
        state.loading = true;
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.orders.unshift(action.payload);
      })
      .addCase(placeOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ---------------------
      // FETCH ORDERS
      // ---------------------
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default orderSlice.reducer;
