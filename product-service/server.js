const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());
app.use('/uploads', express.static('uploads'));

// Connect MongoDB
mongoose.connect('mongodb://localhost/productdb');

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  stock: Number,
  image: String
});

const Product = mongoose.model('Product', productSchema);

// Multer setup for image upload
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 20 * 1024 * 1024 } // 20MB max file size
});

// Add product with image
app.post('/products', upload.single('image'), async (req, res) => {
  const imagePath = req.file ? `http://localhost:3002/uploads/${req.file.filename}` : null;
  const product = new Product({
    name: req.body.name,
    price: req.body.price,
    stock: req.body.stock,
    image: imagePath
  });
  await product.save();
  res.json({ message: "Product added", product });
});

// Get all products
app.get('/products', async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// Get product by id
app.get('/products/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

// Update product by id
app.put('/products/:id', upload.single('image'), async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });

  product.name = req.body.name || product.name;
  product.price = req.body.price || product.price;
  product.stock = req.body.stock || product.stock;
  if (req.file) {
    product.image = `http://localhost:3002/uploads/${req.file.filename}`;
  }

  await product.save();
  res.json({ message: 'Product updated', product });
});

// Delete product by id
app.delete('/products/:id', async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json({ message: 'Product deleted' });
});

app.listen(3002, () => console.log('Product Service on 3002'));
