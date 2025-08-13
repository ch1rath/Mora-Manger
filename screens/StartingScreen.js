import { useNavigation } from "@react-navigation/native";
import { View, Text, Image, TouchableOpacity, TextInput } from "react-native";
import { Entypo } from "@expo/vector-icons";
import { useEffect, useState } from "react";

import firebase from "firebase";

const StartingScreen = () => {
  const navigation = useNavigation();
  const [showPassword, setShowPassword] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    firebase.auth().onAuthStateChanged((user) => {
      if (user) {
        navigation.replace("Home");
      }
    });
  }, []);

  const handleLogin = () => {
    firebase
      .auth()
      .signInWithEmailAndPassword(email, password)
      .then((res) => {
        console.log("Success");
        console.log(res);
      })
      .catch((err) => {
        console.log("Failure");
        console.log(err);
      });
  };

  return (
    <View className="flex-1 pt-10 bg-[#edf2f4]">
      {/* App Icon */}
      <View className="pt-16 items-center">
        <Image
          source={require("../assets/appIcon.png")}
          className="w-48 h-48 rounded-full"
        />
      </View>

      {/* Introduction */}
      <View className="flex-1 mt-5 mx-5 justify-center">
        <Text className="font-extrabold text-6xl text-center text-[#2b2d42]">
          Mora Manager
        </Text>
      </View>

      {/* Controls */}
      <View className="space-y-6 px-5 mb-24">
        <TextInput
          className="mx-5 border border-red-400 p-3 rounded-lg"
          placeholder="Email"
          value={email}
          onChangeText={(email) => setEmail(email)}
        />

        <View className="flex-row items-center">
          <TextInput
            className="mx-5 border border-red-400 p-3 rounded-lg flex-1"
            placeholder="Password"
            secureTextEntry={showPassword}
            value={password}
            onChangeText={(password) => setPassword(password)}
          />

          <TouchableOpacity
            className="absolute right-9"
            onPress={() => setShowPassword((prev) => !prev)}
          >
            <Entypo
              name={showPassword ? "eye-with-line" : "eye"}
              size={24}
              color="black"
            />
          </TouchableOpacity>
        </View>

        {/* Login button */}
        <TouchableOpacity
          onPress={handleLogin}
          className="mx-16 p-5 border justify-center items-center  
        bg-[#ef233c] rounded-3xl"
        >
          <Text className="text-lg font-bold text-white">Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
export default StartingScreen;
