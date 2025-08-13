import { configureStore } from "@reduxjs/toolkit";
import ordersReducer from "./features/ordersSlice";

export const store = configureStore({
  reducer: {
    orders: ordersReducer,
  },
});
