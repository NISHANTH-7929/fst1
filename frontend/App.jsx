import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', stock: '' });
  const [image, setImage] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const API = 'http://localhost:3000';

  // Filter products by search
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate cart total
  const cartTotal = cart.reduce((sum, item) => sum + parseFloat(item.price || 0), 0).toFixed(2);

  // Load products
  const loadProducts = async () => {
    const res = await axios.get(`${API}/products`);
    console.log('Loaded products:', res.data);
    setProducts(res.data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // Handle image upload
  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  // Add product with image
  const addProduct = async () => {
    if (!newProduct.name || !newProduct.price || !newProduct.stock) {
      alert('Please fill in all required fields (name, price, stock)');
      return;
    }
    if (image && image.size > 20 * 1024 * 1024) {
      alert('Image too large, max 20MB. Please choose a smaller file.');
      return;
    }

    try {
      const formData = new FormData();
      formData.append('name', newProduct.name);
      formData.append('price', newProduct.price);
      formData.append('stock', newProduct.stock);
      if (image) {
        formData.append('image', image);
      }

      const response = await axios.post(`${API}/products`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      console.log('Product added successfully:', response.data);
      setNewProduct({ name: '', price: '', stock: '' });
      setImage(null);
      loadProducts();
      alert('Product added!');
    } catch (error) {
      console.error('Error adding product:', error);
      alert('Error adding product: ' + error.message);
    }
  };

  const startEditProduct = (product) => {
    console.log('Starting edit for product:', product);
    setEditingProduct(product);
    setNewProduct({ name: product.name, price: product.price, stock: product.stock });
    setImage(null);
  };

  const cancelEdit = () => {
    setEditingProduct(null);
    setNewProduct({ name: '', price: '', stock: '' });
    setImage(null);
  };

  const updateProduct = async () => {
    if (!editingProduct) return;

    if (!newProduct.name || !newProduct.price || !newProduct.stock) {
      alert('Please fill in all required fields (name, price, stock)');
      return;
    }
    if (image && image.size > 20 * 1024 * 1024) {
      alert('Image too large, max 20MB. Please choose a smaller file.');
      return;
    }

    try {
      console.log('Updating product with ID:', editingProduct._id);
      const formData = new FormData();
      formData.append('name', newProduct.name);
      formData.append('price', newProduct.price);
      formData.append('stock', newProduct.stock);
      if (image) {
        formData.append('image', image);
      }

      const response = await axios.put(`${API}/products/${editingProduct._id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      console.log('Product updated successfully:', response.data);
      setEditingProduct(null);
      setNewProduct({ name: '', price: '', stock: '' });
      setImage(null);
      loadProducts();
      alert('Product updated!');
    } catch (error) {
      console.error('Error updating product:', error);
      alert('Error updating product: ' + error.message);
    }
  };

  const deleteProduct = async (id) => {
    try {
      await axios.delete(`${API}/products/${id}`);
      loadProducts();
      alert('Product deleted');
    } catch (error) {
      console.error('Error deleting product:', error);
      alert('Error deleting product: ' + error.message);
    }
  };

  // Add to cart
  const addToCart = (product) => {
    setCart([...cart, product]);
    alert('Added to cart!');
  };

  // Remove from cart
  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith('http')) return imagePath;
    return `${API}${imagePath}`;
  };

  // Checkout
  const checkout = async () => {
    if (cart.length === 0) {
      alert('Cart is empty');
      return;
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    await axios.post(`${API}/order/order`, {
      items: cart,
      total: total
    });

    alert('Order placed!');
    setCart([]);
  };

  return (
    <div style={styles.container}>
      <h1>🛒 E-Commerce Store</h1>

      {/* Add Product Section */}
      <div style={styles.section}>
        <h2>Add Product</h2>
        <input
          type="text"
          placeholder="Product name"
          value={newProduct.name}
          onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
          style={styles.input}
        />
        <input
          type="number"
          placeholder="Price"
          value={newProduct.price}
          onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
          style={styles.input}
        />
        <input
          type="number"
          placeholder="Stock"
          value={newProduct.stock}
          onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
          style={styles.input}
        />
        <input type="file" onChange={handleImageChange} style={styles.input} />
        {editingProduct ? (
          <>
            <button onClick={updateProduct} style={styles.btn}>Update Product</button>
            <button onClick={cancelEdit} style={{ ...styles.btn, background: '#6c757d', marginLeft: '10px' }}>Cancel</button>
          </>
        ) : (
          <button onClick={addProduct} style={styles.btn}>Add Product</button>
        )}
      </div>

      {/* Search Section */}
      <div style={styles.section}>
        <h2>Search Products</h2>
        <input
          type="text"
          placeholder="Search by product name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.input}
        />
        <p style={{fontSize:'14px',color:'#666'}}>Found {filteredProducts.length} product(s)</p>
      </div>

      {/* Products Section */}
      <div style={styles.section}>
        <h2>Products</h2>
        <div style={styles.grid}>
          {filteredProducts.map((product) => (
            <div key={product._id} style={styles.card}>
              {product.image && <img src={getImageUrl(product.image)} alt={product.name} style={styles.image} />}
              <h3>{product.name}</h3>
              <p>Price: ${product.price}</p>
              <p>Stock: {product.stock}</p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
                <button onClick={() => addToCart(product)} style={styles.btn}>Add to Cart</button>
                <button onClick={() => startEditProduct(product)} style={{ ...styles.btn, background: '#ffc107' }}>Edit</button>
                <button onClick={() => deleteProduct(product._id)} style={{ ...styles.btn, background: '#dc3545' }}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cart Section */}
      <div style={styles.section}>
        <h2>Cart ({cart.length} items)</h2>
        {cart.length === 0 ? (
          <p style={{color:'#999'}}>Your cart is empty</p>
        ) : (
          <>
            {cart.map((item, idx) => (
              <div key={idx} style={styles.cartItem}>
                {item.image && <img src={getImageUrl(item.image)} alt={item.name} style={styles.smallImage} />}
                <span style={{flex:1}}>{item.name} - ${item.price}</span>
                <button onClick={() => removeFromCart(idx)} style={{...styles.btn, background:'#dc3545', padding:'5px 10px'}}>Remove</button>
              </div>
            ))}
            <div style={{marginTop:'15px',padding:'10px',background:'#f0f0f0',borderRadius:'5px',fontSize:'16px',fontWeight:'bold'}}>
              Total: ${cartTotal}
            </div>
            <button onClick={checkout} style={styles.checkoutBtn}>Checkout</button>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { padding: '20px', fontFamily: 'Arial' },
  section: { marginBottom: '30px', border: '1px solid #ccc', padding: '15px', borderRadius: '5px' },
  input: { padding: '8px', margin: '5px', width: '200px' },
  btn: { padding: '8px 15px', background: '#007bff', color: 'white', border: 'none', cursor: 'pointer', marginTop: '10px' },
  checkoutBtn: { padding: '10px 20px', background: '#28a745', color: 'white', border: 'none', cursor: 'pointer', fontSize: '16px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' },
  card: { border: '1px solid #ddd', padding: '10px', borderRadius: '5px', textAlign: 'center' },
  image: { width: '100%', height: '150px', objectFit: 'cover', borderRadius: '5px' },
  smallImage: { width: '50px', height: '50px', objectFit: 'cover', marginRight: '10px' },
  cartItem: { display: 'flex', alignItems: 'center', padding: '10px', background: '#f9f9f9', marginBottom: '5px', borderRadius: '3px' }
};

export default App;
