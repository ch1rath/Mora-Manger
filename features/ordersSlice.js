import { createSlice } from "@reduxjs/toolkit";
import { retrieveOrders } from "../utils/firebaseUtils";

const initialState = {
  items: [],
};

export const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    ordersReceived: (state, action) => {
      state.items = action.payload;
    },
  },
});

export const { ordersReceived } = ordersSlice.actions;

export const fetchOrders = () => (dispatch) => {
  retrieveOrders()
    .then((orders) => {
      dispatch(ordersReceived(orders));
      console.log("Dispatched to store");
      console.log(orders);
    })
    .catch((error) => {
      console.log("Orders Fetching Failed");
      console.log(error);
    });
};

export const selectOrdersTotal = (state) => {
  return state.orders.items?.length;
};

export const selectEachDishCount = (state) => {
  const dishCount = {};

  for (let order of state.orders.items) {
    for (let dish in order.basket) {
      dishCount[dish] = (dishCount[dish] || 0) + order.basket[dish];
    }
  }

  return dishCount;
};

export default ordersSlice.reducer;
