importScripts("https://www.gstatic.com/firebasejs/12.17.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/12.17.1/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDQvPW7R8lHrmNI0bGwvRT4Sbg8K02t_3Q",
  authDomain: "clothes-clothes-and-clothes.firebaseapp.com",
  projectId: "clothes-clothes-and-clothes",
  storageBucket: "clothes-clothes-and-clothes.firebasestorage.app",
  messagingSenderId: "81788385223",
  appId: "1:81788385223:web:e7a86a452162c4d7aa8be2"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log("Background message received:", payload);
});
