import { View, Text } from "react-native";
import DishCount from "../components/DishCount";
import TotalOrders from "../components/TotalOrders";

const StatScreen = () => {
  return (
    <View className="py-20">
      <TotalOrders />
      <DishCount />
    </View>
  );
};

export default StatScreen;
