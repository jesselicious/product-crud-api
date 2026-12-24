const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse incoming JSON bodies
app.use(express.json());

// In-memory storage
let products = [
  { id: 1, name: 'Wireless Headphones', price: 120, stock: 15 },
  { id: 2, name: 'Mechanical Keyboard', price: 85, stock: 30 }
];
let nextId = 3;

// Create a product
app.post('/products', (req, res) => {
  const { name, price, stock } = req.body;

  if (!name || typeof price !== 'number') {
    return res.status(400).json({
      error: 'Valid product name and numeric price are required.'
    });
  }

  const newProduct = {
    id: nextId++,
    name,
    price,
    stock: typeof stock === 'number' ? stock : 0
  };

  products.push(newProduct);
  return res.status(201).json(newProduct);
});

// Get all products
app.get('/products', (req, res) => {
  return res.status(200).json(products);
});

// Get a product by ID
app.get('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((item) => item.id === id);

  if (!product) {
    return res.status(404).json({ error: 'Product not found.' });
  }

  return res.status(200).json(product);
});

// Update a product
app.put('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Product not found.' });
  }

  const { name, price, stock } = req.body;
  const existing = products[index];

  const updatedProduct = {
    ...existing,
    name: name !== undefined ? name : existing.name,
    price: price !== undefined ? price : existing.price,
    stock: stock !== undefined ? stock : existing.stock
  };

  products[index] = updatedProduct;
  return res.status(200).json(updatedProduct);
});

// Delete a product
app.delete('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Product not found.' });
  }

  const [deletedProduct] = products.splice(index, 1);
  return res.status(200).json({
    message: 'Product deleted successfully.',
    product: deletedProduct
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
