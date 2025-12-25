const express = require('express');
const router = express.Router();
const { isLoggedIn, isBuyer } = require('../middleware/auth');
const Product = require('../models/Product');
const Bid = require('../models/Bid');
const Order = require('../models/Order');

// Dashboard
router.get('/', isLoggedIn, isBuyer, async (req, res) => {
  try {
    res.render('buyer', { user: res.locals.user, products: [] });
  } catch (err) {
    console.error(err);
    res.render('buyer', { user: res.locals.user, products: [] });
  }
});

// Browse Products
router.get('/products', isLoggedIn, isBuyer, async (req, res) => {
  try {
    const products = await Product.find({ status: 'OPEN' });
    res.render('buyer-products', { user: res.locals.user, products });
  } catch (err) {
    console.error(err);
    res.render('buyer-products', { user: res.locals.user, products: [] });
  }
});

// My Bids
router.get('/bids', isLoggedIn, isBuyer, async (req, res) => {
  try {
    const bids = await Bid.find({ buyerId: req.session.user._id });
    res.render('buyer-bids', { user: res.locals.user, bids });
  } catch (err) {
    console.error(err);
    res.render('buyer-bids', { user: res.locals.user, bids: [] });
  }
});

// Orders
router.get('/orders', isLoggedIn, isBuyer, async (req, res) => {
  try {
    const orders = await Order.find({ buyerId: req.session.user._id });
    res.render('buyer-orders', { user: res.locals.user, orders });
  } catch (err) {
    console.error(err);
    res.render('buyer-orders', { user: res.locals.user, orders: [] });
  }
});

module.exports = router;
