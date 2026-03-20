const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

// ✅ FIXED PRODUCTS
const products = [
  {
    id: 1,
    name: "Sneakers",
    price: 3000,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    id: 2,
    name: "Watch",
    price: 5000,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  },
  {
    id: 3,
    name: "Shirt",
    price: 1500,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500"
  }
];

// ✅ ROUTE
app.get("/api/products", (req, res) => {
  res.json(products);
});

// ✅ SERVER START
app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});