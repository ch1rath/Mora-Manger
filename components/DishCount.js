import { useEffect, useState } from "react";
import { View, Text } from "react-native";
import { useSelector } from "react-redux";
import { selectEachDishCount } from "../features/ordersSlice";
import { retrieveMenuItems } from "../utils/firebaseUtils";

const DishCount = () => {
  const [menu, setMenu] = useState([]);
  const eachDishCount = useSelector(selectEachDishCount);

  useEffect(() => {
    retrieveMenuItems().then((menuItems) => {
      setMenu(menuItems);
    });
  }, []);

  const getDishName = (menuId) => {
    const index = menu.findIndex((item) => item.id === menuId);
    return menu[index]?.payload.dishName;
  };

  return (
    <View className="m-4">
      <Text className="text-lg font-semibold">DishCount</Text>
      {Object.entries(eachDishCount).map(([menuId, quantity]) => (
        <View
          className="flex-row  m-2 py-4 rounded-xl justify-between 
                    items-center px-16"
        >
          <Text>{getDishName(menuId)}</Text>
          <Text>{quantity}</Text>
        </View>
      ))}
    </View>
  );
};

export default DishCount;
