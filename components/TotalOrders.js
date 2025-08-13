import { useEffect } from "react";
import { View, Text } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders, selectOrdersTotal } from "../features/ordersSlice";

const TotalOrders = () => {
  const dispatch = useDispatch();
  const activeOrdersCount = useSelector(selectOrdersTotal);

  // Get the total number of active orders
  useEffect(() => {
    dispatch(fetchOrders());
  }, []);

  return (
    <View
      className="bg-white py-4 rounded-xl mx-8 space-y-5 border-2
                 border-orange-500"
    >
      <Text className="text-4xl font-bold text-center">Total Orders</Text>
      <Text className="font-extrabold text-6xl text-center">
        {activeOrdersCount}
      </Text>
    </View>
  );
};

export default TotalOrders;
