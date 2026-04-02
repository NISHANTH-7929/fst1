const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

let cart = [];

// Add to cart
app.post('/cart', (req, res) => {
  cart.push(req.body);
  res.json({ message: "Added to cart", cart });
});

// Get cart
app.get('/cart', (req, res) => {
  res.json(cart);
});

// Clear cart
app.delete('/cart', (req, res) => {
  cart = [];
  res.send("Cart cleared");
});

app.listen(3003, () => console.log('Cart Service on 3003'));
