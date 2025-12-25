const express = require('express');
const router = express.Router();
const { isLoggedIn, isAdmin } = require('../middleware/auth');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

// Dashboard
router.get('/', isLoggedIn, isAdmin, async (req, res) => {
  try {
    const users = await User.find();
    const products = await Product.find();
    const orders = await Order.find();
    res.render('admin', { user: res.locals.user, users, products, orders });
  } catch (err) {
    console.error(err);
    res.render('admin', { user: res.locals.user, users: [], products: [], orders: [] });
  }
});

module.exports = router;
