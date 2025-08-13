import { View, Text, TouchableOpacity, Image, TextInput } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { AntDesign } from "@expo/vector-icons";

import firebase from "firebase";

const AddFoodScreen = () => {
  const [image, setImage] = useState(null);
  const [dishName, setDishName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);
  const [stack, setStack] = useState(0);

  const pickImage = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    console.log(result);

    if (!result.cancelled) {
      setImage(result.uri);
    }
  };

  const publishFood = async () => {
    // Upload the image to Firebase storage
    const response = await fetch(image);
    const blob = await response.blob();

    const childPath = `menu/${Math.random().toString(36)}.${image
      .split(".")
      .pop()}`;

    const uploadTask = firebase
      .storage()
      .ref()
      .child(childPath)
      .put(blob, { contentType: "image/jpeg" });

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const progress = snapshot.bytesTransferred / snapshot.totalBytes;
        console.log(progress);
      },
      (error) => {
        console.log(error);
      },
      () => {
        uploadTask.snapshot.ref.getDownloadURL().then((downloadURL) => {
          console.log("File available at: ", downloadURL);

          // Create a firestore entry
          firebase
            .firestore()
            .collection("menu")
            .add({
              dishName,
              description,
              price: parseFloat(price),
              imgURL: downloadURL,
              stack: parseInt(stack),
            })
            .then(() => console.log("Entry created"))
            .catch((err) => console.log(err));
        });
      }
    );
  };

  return (
    <View className="flex-1">
      <TouchableOpacity onPress={pickImage} className="items-center p-5">
        <AntDesign name="pluscircleo" size={24} color="black" />
      </TouchableOpacity>

      {image && <Image source={{ uri: image }} className="flex-1" />}

      <View className="flex-1 space-y-5 my-5">
        <TextInput
          className="mx-4 p-2 border rounded-lg border-red-400"
          placeholder="Dish Name"
          value={dishName}
          onChangeText={(dishName) => setDishName(dishName)}
        />

        <TextInput
          className="mx-4 p-2 border rounded-lg border-red-400"
          placeholder="Description"
          value={description}
          onChangeText={(description) => setDescription(description)}
        />

        <TextInput
          className="mx-4 p-2 border rounded-lg border-red-400"
          placeholder="Price"
          value={price}
          onChangeText={(price) => setPrice(price)}
        />

        <TextInput
          className="mx-4 p-2 border rounded-lg border-red-400"
          placeholder="Stack Number"
          value={stack}
          onChangeText={(stack) => setStack(stack)}
        />

        <TouchableOpacity
          className="p-3 border mx-4 rounded-lg"
          onPress={publishFood}
        >
          <Text className="text-center font-bold">Publish</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AddFoodScreen;
