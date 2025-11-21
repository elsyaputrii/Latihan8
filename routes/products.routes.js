const express = require('express');
const router = express.Router();
const productController = require('../controllers/products.controller');
const { authBearer } = require('../middlewares/auth.middleware');

// Routing standar REST API untuk produk
router.get('/', productController.getAllProducts); // get all products
router.get('/:id', productController.getProductById); // get product by id
router.post('/', authBearer, productController.createProduct); // create new product (protected)
router.put('/:id', authBearer, productController.updateProduct); // update product by id (protected)
router.delete('/:id', authBearer, productController.deleteProduct); // delete product by id (protected)

module.exports = router;
