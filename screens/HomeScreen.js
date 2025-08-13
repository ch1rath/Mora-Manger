import { useNavigation } from "@react-navigation/native";
import { View, Text, TouchableOpacity } from "react-native";

import firebase from "firebase";

const HomeScreen = () => {
  const navigation = useNavigation();

  const handleSignOut = () => {
    firebase
      .auth()
      .signOut()
      .then(() => {
        navigation.replace("Starting");
      });
  };

  return (
    <View>
      {/* Add food Item Button*/}
      <TouchableOpacity
        onPress={() => navigation.navigate("AddFood")}
        className="mx-16 my-5 p-2 border justify-center items-center  
        bg-[#ef233c] rounded-3xl"
      >
        <Text className="text-lg font-bold text-white">Add Food Item</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate("Stat")}
        className="mx-16 my-5 p-2 border justify-center items-center  
        bg-[#ef233c] rounded-3xl"
      >
        <Text className="text-lg font-bold text-white">Statistics</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={handleSignOut}
        className="mx-16 my-5 p-2 border justify-center items-center  
        bg-[#ef233c] rounded-3xl"
      >
        <Text className="text-lg font-bold text-white">Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;
