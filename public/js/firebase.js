// Firebase initialization shared across all pages.
// Loaded after the Firebase compat SDK <script> tags.
const firebaseConfig = {
  apiKey: "AIzaSyCe9rbKrY4fZNII7Mk4pF5jkkCeD_G0Z_w",
  authDomain: "smart-grocery-price-comparator.firebaseapp.com",
  projectId: "smart-grocery-price-comparator",
  storageBucket: "smart-grocery-price-comparator.appspot.com",
  messagingSenderId: "139120870100",
  appId: "1:139120870100:android:f1a0643510d016456bf141",
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const provider = new firebase.auth.GoogleAuthProvider();

// Firestore is optional: if rules block access or the collection is empty,
// the app falls back to the /api/groceries sample data.
let db = null;
try {
  db = firebase.firestore();
} catch (e) {
  console.warn("Firestore unavailable, will use sample data.", e);
}

// Redirects to login if no user is signed in. Returns a promise that resolves
// with the authenticated user.
function requireAuth() {
  return new Promise((resolve) => {
    auth.onAuthStateChanged((user) => {
      if (!user) {
        window.location.href = "/login.html";
      } else {
        resolve(user);
      }
    });
  });
}

function signOut() {
  auth.signOut().then(() => {
    window.location.href = "/login.html";
  });
}
