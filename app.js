require("dotenv").config();

const express = require('express');
const path = require('path');
const session = require('express-session');
const db = require('./config/db');

const authRoutes = require('./routes/auth');
const farmerRoutes = require('./routes/farmer');
const buyerRoutes = require('./routes/buyer');
const adminRoutes = require('./routes/admin');
const { attachUser } = require('./middleware/auth');

// Connect to DB (uses MONGO_URI or defaults)
db.connect();

const app = express();
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Session MUST be initialized before attachUser and before route-level auth
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'change-this-secret',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 24 }
  })
);

// attachUser: safe helper that sets res.locals.user even if session is missing
app.use(attachUser);

// Mount routers
app.use('/auth', authRoutes);
app.use('/farmer', farmerRoutes);
app.use('/buyer', buyerRoutes);
app.use('/admin', adminRoutes);

// Handle old /login and /register routes (for backwards compatibility)
// This ensures both /login and /auth/login work
app.get('/login', (req, res) => res.redirect('/auth/login'));
app.get('/register', (req, res) => res.redirect('/auth/register'));
app.post('/login', (req, res, next) => {
  // Forward POST /login to the auth router
  req.url = '/login';
  req.originalUrl = '/login';
  authRoutes.handle(req, res, next);
});
app.post('/register', (req, res, next) => {
  // Forward POST /register to the auth router
  req.url = '/register';
  req.originalUrl = '/register';
  authRoutes.handle(req, res, next);
});

app.get('/', (req, res) => res.redirect('/auth/login'));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server started on ${PORT}`));
