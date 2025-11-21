const express = require('express');
const app = express();
const PORT = 8001;

app.use(express.json());

// Route utama
app.get('/', (req, res) => {
  res.send('Hello, World');
});

// Routes untuk produk
const productRoutes = require('./routes/products.routes');
app.use('/api/products', productRoutes);

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
