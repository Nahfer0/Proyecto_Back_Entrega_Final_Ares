
const express = require('express');
const Product = require('../models/Product');
const Cart = require('../models/Cart');
const router = express.Router();

router.get('/products', async (req, res) => {
  const products = await Product.find().limit(10);
  res.render('products/index', { products });
});

router.get('/products/:pid', async (req, res) => {
  const product = await Product.findById(req.params.pid);
  res.render('products/detail', { product });
});

router.get('/carts/:cid', async (req, res) => {
  const cart = await Cart.findById(req.params.cid).populate('products.product');
  res.render('carts/cart', { cart });
});

module.exports = router;
