const express = require("express");
const path = require("path");

const app = express();

app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname, "public")));

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 2500,
    image: "/Image/tech/image 86.png",
    description: "Comfortable wireless headphones for everyday music, calls, and travel."
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 4000,
    image: "/Image/tech/image 85.png",
    description: "A compact smart watch with a clean display and daily activity tracking."
  },
  {
    id: 3,
    name: "Gaming Mouse",
    price: 1800,
    image: "/Image/tech/image 23.png",
    description: "Responsive gaming mouse built for precise movement and long sessions."
  },
  {
    id: 4,
    name: "Sofa Chair",
    price: 7800,
    image: "/Image/interior/image 93.png",
    description: "Modern sofa chair with a soft profile for living rooms and lounges."
  },
  {
    id: 5,
    name: "Casual Jacket",
    price: 3200,
    image: "/Layout/alibaba/Image/cloth/image 26.png",
    description: "Lightweight casual jacket for comfortable everyday styling."
  },
  {
    id: 6,
    name: "Home Decor Set",
    price: 2100,
    image: "/Layout/alibaba/Image/interior/image 90.png",
    description: "Simple interior decor set to add a finished look to your space."
  }
];

app.get("/", (req, res) => {
  res.render("home", { products });
});

app.get("/products", (req, res) => {
  res.render("products", { products });
});

app.get("/products/:id", (req, res) => {
  const product = products.find(
    p => p.id == req.params.id
  );

  if (!product) {
    return res.status(404).send("Product not found");
  }

  res.render("product", { product });
});

if (require.main === module) {
  app.listen(3000, error => {
    if (error) {
      console.error("Unable to start server:", error.message);
      return;
    }

    console.log("Server running on http://localhost:3000");
  });
}

module.exports = app;
