# 🛒 Smart Grocery Price Comparator

Compare grocery prices across three Chennai stores (Balayya, Sai RAM, Medium Bazzer), find the cheapest option, build a cart, and check out — all with a clean green-themed, mobile-responsive UI.

## Features

- **Google Sign-In** with Firebase Authentication
- **Live search** — filters products as you type
- **Category filter** buttons
- **Price comparison** across all 3 stores, with the cheapest highlighted in green
- **Savings amount** shown on every product
- **Add to cart** with persistent cart (localStorage)
- **Cart** with delete option and a **best-store recommendation**
- **Payment page** — GPay, PhonePe, Paytm, BHIM UPI, Credit/Debit Card, Net Banking, Cash on Delivery
- **Order confirmation** with a generated Order ID
- **Nearby stores** page with an interactive **OpenStreetMap (Leaflet.js)** map
- Fully **mobile responsive**

## Tech Stack

- **Backend:** Node.js + Express (`server.js`) serving static files and a small JSON API
- **Frontend:** Vanilla HTML/CSS/JS
- **Auth & Data:** Firebase Auth + Firestore (`groceries` collection)
- **Maps:** Leaflet.js + OpenStreetMap tiles

## Getting Started

```bash
npm install
npm start
```

Then open http://localhost:3000 — you'll be redirected to the login page.

## Firestore Data

The app reads from the Firestore `groceries` collection. Each document should have:

| Field           | Meaning                          |
| --------------- | -------------------------------- |
| `Name`          | Product name                     |
| `balayya`       | Price at Balayya store           |
| `sai RAM`       | Price at Sai RAM store           |
| `medium Bazzer` | Price at Medium Bazzer store     |
| `category`      | Product category (for filtering) |

> If the Firestore collection is empty or unreachable, the app automatically falls back to a built-in sample catalogue (`/api/groceries`) so it always works out of the box.

## Stores

| Store         | Area               | Coordinates        |
| ------------- | ------------------ | ------------------ |
| Balayya       | Anna Nagar, Chennai| 13.0850, 80.2101   |
| Sai RAM       | T Nagar, Chennai   | 13.0418, 80.2341   |
| Medium Bazzer | Vadapalani, Chennai| 13.0524, 80.2120   |

## Project Structure

```
server.js              Express backend + JSON API
public/
  login.html           Google login
  home.html            Home / dashboard
  compare.html         Search, filter & compare prices
  cart.html            Cart + best-store recommendation
  payment.html         Payment methods + order confirmation
  stores.html          Leaflet map of nearby stores
  css/style.css        Shared green-theme styles
  js/firebase.js       Firebase init + auth helpers
  js/common.js         Cart, product loading, nav helpers
```

## Firebase Setup Notes

For Google Sign-In to work in your own deployment:

1. In the [Firebase Console](https://console.firebase.google.com/), enable **Authentication → Sign-in method → Google**.
2. Add your domain (e.g. `localhost`) under **Authentication → Settings → Authorized domains**.
3. Set Firestore rules to allow authenticated reads of `groceries`, e.g.:

   ```
   match /groceries/{doc} {
     allow read: if request.auth != null;
   }
   ```
