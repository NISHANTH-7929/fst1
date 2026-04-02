const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

let orders = [];
let orderId = 1;

// Place order
app.post('/order', async (req, res) => {
  // Call payment service
  const paymentRes = await axios.post('http://localhost:3005/pay', { 
    amount: req.body.total 
  });

  const order = {
    id: orderId++,
    items: req.body.items,
    total: req.body.total,
    payment: paymentRes.data,
    date: new Date()
  };

  orders.push(order);
  res.json({ message: "Order placed", order });
});

// Get orders
app.get('/orders', (req, res) => {
  res.json(orders);
});

app.listen(3004, () => console.log('Order Service on 3004'));
