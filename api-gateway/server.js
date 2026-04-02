const express = require('express');
const proxy = require('express-http-proxy');
const cors = require('cors');

const app = express();
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(cors());

// API Gateway routes to different microservices
app.use('/users', proxy('http://localhost:3001'));
app.use('/products', proxy('http://localhost:3002', {
  proxyReqPathResolver: function (req) {
    return '/products' + req.url;
  },
  parseReqBody: false
}));
app.use('/uploads', proxy('http://localhost:3002/uploads'));
app.use('/cart', proxy('http://localhost:3003'));
app.use('/order', proxy('http://localhost:3004'));
app.use('/payment', proxy('http://localhost:3005'));

app.listen(3000, () => console.log('API Gateway on 3000'));
