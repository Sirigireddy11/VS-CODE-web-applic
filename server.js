const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Store metadata (kept in sync with the field names used in the Firestore
// `groceries` collection). The `field` value maps a store to the price column
// stored on each product document.
const STORES = [
  {
    id: "balayya",
    field: "balayya",
    name: "Balayya",
    area: "Anna Nagar, Chennai",
    lat: 13.085,
    lng: 80.2101,
  },
  {
    id: "sairam",
    field: "sai RAM",
    name: "Sai RAM",
    area: "T Nagar, Chennai",
    lat: 13.0418,
    lng: 80.2341,
  },
  {
    id: "mediumbazzer",
    field: "medium Bazzer",
    name: "Medium Bazzer",
    area: "Vadapalani, Chennai",
    lat: 13.0524,
    lng: 80.212,
  },
];

// Fallback catalogue used when the Firestore `groceries` collection is empty or
// unreachable, so the app always has data to demonstrate price comparison.
const SAMPLE_GROCERIES = [
  { Name: "Rice (1kg)", category: "Staples", balayya: 62, "sai RAM": 58, "medium Bazzer": 65 },
  { Name: "Wheat Flour (1kg)", category: "Staples", balayya: 48, "sai RAM": 52, "medium Bazzer": 45 },
  { Name: "Sugar (1kg)", category: "Staples", balayya: 44, "sai RAM": 42, "medium Bazzer": 46 },
  { Name: "Toor Dal (1kg)", category: "Staples", balayya: 135, "sai RAM": 140, "medium Bazzer": 129 },
  { Name: "Milk (1L)", category: "Dairy", balayya: 54, "sai RAM": 50, "medium Bazzer": 52 },
  { Name: "Curd (500g)", category: "Dairy", balayya: 35, "sai RAM": 38, "medium Bazzer": 33 },
  { Name: "Butter (100g)", category: "Dairy", balayya: 58, "sai RAM": 55, "medium Bazzer": 60 },
  { Name: "Tomato (1kg)", category: "Vegetables", balayya: 30, "sai RAM": 28, "medium Bazzer": 32 },
  { Name: "Onion (1kg)", category: "Vegetables", balayya: 36, "sai RAM": 40, "medium Bazzer": 34 },
  { Name: "Potato (1kg)", category: "Vegetables", balayya: 28, "sai RAM": 26, "medium Bazzer": 30 },
  { Name: "Apple (1kg)", category: "Fruits", balayya: 150, "sai RAM": 145, "medium Bazzer": 160 },
  { Name: "Banana (dozen)", category: "Fruits", balayya: 48, "sai RAM": 50, "medium Bazzer": 44 },
  { Name: "Coca Cola (1.25L)", category: "Beverages", balayya: 65, "sai RAM": 60, "medium Bazzer": 62 },
  { Name: "Tea Powder (250g)", category: "Beverages", balayya: 140, "sai RAM": 135, "medium Bazzer": 138 },
  { Name: "Lay's Chips (52g)", category: "Snacks", balayya: 20, "sai RAM": 22, "medium Bazzer": 18 },
  { Name: "Biscuits (Pack)", category: "Snacks", balayya: 30, "sai RAM": 28, "medium Bazzer": 32 },
];

app.get("/api/stores", (req, res) => {
  res.json(STORES);
});

// Returns the fallback catalogue. The client first tries Firestore directly and
// only falls back to this endpoint when Firestore returns no documents.
app.get("/api/groceries", (req, res) => {
  res.json(SAMPLE_GROCERIES);
});

app.get("/", (req, res) => {
  res.redirect("/login.html");
});

app.listen(PORT, () => {
  console.log(`Smart Grocery Price Comparator running on http://localhost:${PORT}`);
});
