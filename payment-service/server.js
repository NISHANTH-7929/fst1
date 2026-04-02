const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Process payment
app.post('/pay', (req, res) => {
  res.json({ 
    status: "Payment Successful", 
    amount: req.body.amount,
    transactionId: "TXN" + Date.now()
  });
});

app.listen(3005, () => console.log('Payment Service on 3005'));
