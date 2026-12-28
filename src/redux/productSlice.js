import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 1999,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
      description: "Premium wireless headphones",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 2499,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
      description: "Stylish smartwatch",
    },
    {
      id: 3,
      name: "Running Shoes",
      price: 1799,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
      description: "Comfortable running shoes",
    },
  ],
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addToProduct: (state, action) => {
      state.items.push(action.payload);
    },
    deleteProduct: (state, action) => {
      state.items = state.items.filter((product) => product.id !== action.payload);
    },
  },
});

export const { addToProduct, deleteProduct } = productSlice.actions;
export default productSlice.reducer;