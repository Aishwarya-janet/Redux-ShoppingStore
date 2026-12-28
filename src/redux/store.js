import { configureStore } from "@reduxjs/toolkit";
import abc from "./cartSlice";
import xyz from "./productSlice";

const store = configureStore({
  reducer: {
    products: xyz,
    cart: abc,
  },
});

export default store;