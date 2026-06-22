const firebaseConfig = {
  apiKey: "AIzaSyBPI_jRnQ4aW6g-L6vzoRAqrdqLN1dHQjk",
  authDomain: "jeu-concours-lbi.firebaseapp.com",
  databaseURL: "https://jeu-concours-lbi-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "jeu-concours-lbi",
  storageBucket: "jeu-concours-lbi.firebasestorage.app",
  messagingSenderId: "200688063759",
  appId: "1:200688063759:web:6621397325680b02ea9a7a"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.database();
