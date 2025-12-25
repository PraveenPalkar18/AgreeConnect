const express = require('express');
const router = express.Router();
const { isLoggedIn, isFarmer } = require('../middleware/auth');
const Product = require('../models/Product');
const Order = require('../models/Order');

// Dashboard
router.get('/', isLoggedIn, isFarmer, async (req, res) => {
  try {
    const products = await Product.find({ farmerId: req.session.user._id });
    res.render('farmer', { user: res.locals.user, products });
  } catch (err) {
    console.error(err);
    res.render('farmer', { user: res.locals.user, products: [] });
  }
});

// Add product page
router.get('/add-product', isLoggedIn, isFarmer, (req, res) => {
  res.render('farmer-add-product', { user: res.locals.user });
});

// Add product action
router.post('/add-product', isLoggedIn, isFarmer, async (req, res) => {
  try {
    await Product.create({
      farmerId: req.session.user._id,
      name: req.body.name,
      quantity: req.body.quantity,
      basePrice: req.body.price
    });
    res.redirect('/farmer/products');
  } catch (err) {
    console.error(err);
    res.redirect('/farmer/add-product');
  }
});

// Products list
router.get('/products', isLoggedIn, isFarmer, async (req, res) => {
  try {
    const products = await Product.find({ farmerId: req.session.user._id });
    res.render('farmer-products', { user: res.locals.user, products });
  } catch (err) {
    console.error(err);
    res.render('farmer-products', { user: res.locals.user, products: [] });
  }
});

// Orders
router.get('/orders', isLoggedIn, isFarmer, async (req, res) => {
  try {
    const orders = await Order.find({ farmerId: req.session.user._id });
    res.render('farmer-orders', { user: res.locals.user, orders });
  } catch (err) {
    console.error(err);
    res.render('farmer-orders', { user: res.locals.user, orders: [] });
  }
});

module.exports = router;
