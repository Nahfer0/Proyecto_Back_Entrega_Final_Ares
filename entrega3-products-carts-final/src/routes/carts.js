
const express = require('express');
const Cart = require('../models/Cart');
const router = express.Router();

router.post('/', async (req, res) => {
  const cart = await Cart.create({ products: [] });
  res.json(cart);
});

router.get('/:cid', async (req, res) => {
  const cart = await Cart.findById(req.params.cid).populate('products.product');
  res.json(cart);
});

router.delete('/:cid/products/:pid', async (req, res) => {
  const cart = await Cart.findById(req.params.cid);
  cart.products = cart.products.filter(p => p.product.toString() !== req.params.pid);
  await cart.save();
  res.json(cart);
});

router.put('/:cid', async (req, res) => {
  const cart = await Cart.findById(req.params.cid);
  cart.products = req.body;
  await cart.save();
  res.json(cart);
});

router.put('/:cid/products/:pid', async (req, res) => {
  const cart = await Cart.findById(req.params.cid);
  const item = cart.products.find(p => p.product.toString() === req.params.pid);
  item.quantity = req.body.quantity;
  await cart.save();
  res.json(cart);
});

router.delete('/:cid', async (req, res) => {
  const cart = await Cart.findById(req.params.cid);
  cart.products = [];
  await cart.save();
  res.json({ status: 'success' });
});

module.exports = router;
