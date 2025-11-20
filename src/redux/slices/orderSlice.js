import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = "http://localhost:8080/api/orders";

// PLACE ORDER
export const placeOrder = createAsyncThunk(
  "orders/placeOrder",
  async (
    { items, address, paymentMethod, totalPrice, token, transactionId },
    { rejectWithValue }
  ) => {
    try {
      console.log("PLACE ORDER THUNK CALLED");

      const formattedItems = items.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        quantity: item.quantity,
        size: item.size,
      }));

      const response = await fetch(`${API_URL}/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          items: formattedItems,
          address,
          paymentMethod,
          totalPrice,
          transactionId: transactionId || null,
        }),
      });

      if (!response.ok) {
        const txt = await response.text();
        throw new Error(txt || "Failed to place order");
      }

      const backendOrder = await response.json();

      if (transactionId) backendOrder.transactionId = transactionId;

      return backendOrder;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// FETCH ORDERS
export const fetchOrders = createAsyncThunk(
  "orders/fetchOrders",
  async (token, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/my-orders`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) throw new Error("Failed to fetch orders");

      return await response.json();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// SLICE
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
      .addCase(placeOrder.pending, (state) => {
        state.loading = true;
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.loading = false;

        if (action.payload) {
          state.orders.unshift(action.payload); // newest order on top
        }
      })
      .addCase(placeOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload || [];
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default orderSlice.reducer;
