import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import StartingScreen from "./screens/StartingScreen";
import HomeScreen from "./screens/HomeScreen";
import AddFoodScreen from "./screens/AddFoodScreen";

import * as firebase from "firebase";
import { firebaseConfig } from "./firebaseKey"; // Firebase API key
import StatScreen from "./screens/StatScreen";
import { Provider } from "react-redux";
import { store } from "./store";

// Initialize Firebase
if (firebase.apps.length === 0) {
  firebase.initializeApp(firebaseConfig);
}

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Provider store={store}>
        <Stack.Navigator>
          <Stack.Screen
            name="Starting"
            component={StartingScreen}
            options={{ headerShown: false }}
          />

          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="AddFood" component={AddFoodScreen} />
          <Stack.Screen
            name="Stat"
            component={StatScreen}
            options={{ headerShown: false }}
          />
        </Stack.Navigator>
      </Provider>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
