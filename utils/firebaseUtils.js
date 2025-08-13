import firebase from "firebase";

export const retrieveOrders = async () => {
  const orders = [];

  // Retrive all orders from 'orders' collection
  const querySnapshot = await firebase.firestore().collection("orders").get();

  querySnapshot.forEach((doc) => {
    orders.push(doc.data());
  });

  return orders;
};

export const retrieveMenuItems = async () => {
  const menuItems = [];

  // Retrive all documents of "menu" collection
  const querySnapshot = await firebase.firestore().collection("menu").get();

  querySnapshot.forEach((doc) => {
    menuItems.push({
      id: doc.id,
      payload: doc.data(),
    });
  });

  console.log(menuItems);

  return menuItems;
};
