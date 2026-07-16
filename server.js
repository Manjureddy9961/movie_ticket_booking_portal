require('dotenv').config();
const express = require('express');
const session = require('express-session');
const path = require('path');
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: process.env.SESSION_SECRET || 'movie-ticket-secret',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 2 } // 2 hours
  })
);

function requireAuthPage(req, res, next) {
  if (req.session && req.session.loggedIn) return next();
  return res.redirect('/login.html');
}

function requireAuthApi(req, res, next) {
  if (req.session && req.session.loggedIn) return next();
  return res.status(401).json({ success: false, message: 'Not logged in.' });
}

// ---------- Protected pages (checked BEFORE the static file handler) ----------
app.get('/booking.html', requireAuthPage, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'booking.html'));
});

app.get('/bookings.html', requireAuthPage, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'bookings.html'));
});

// ---------- Static files (index.html, login.html, css, js) ----------
app.use(express.static(path.join(__dirname, 'public')));

// ---------- Auth API ----------
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const validUser = process.env.APP_USERNAME || 'admin';
  const validPass = process.env.APP_PASSWORD || 'admin123';

  if (username === validUser && password === validPass) {
    req.session.loggedIn = true;
    req.session.username = username;
    return res.json({ success: true });
  }
  return res.status(401).json({ success: false, message: 'Invalid username or password.' });
});

app.post('/api/logout', (req, res) => {
  req.session.destroy(() => res.json({ success: true }));
});

app.get('/api/session', (req, res) => {
  res.json({ loggedIn: !!(req.session && req.session.loggedIn) });
});

// ---------- Booking API ----------
app.post('/api/booking', requireAuthApi, async (req, res) => {
  const { customer_name, email, movie_name, seats, booking_date } = req.body;

  if (!customer_name || !email || !movie_name || !seats || !booking_date) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  try {
    const [result] = await pool.execute(
      `INSERT INTO bookings (customer_name, email, movie_name, seats, booking_date)
       VALUES (?, ?, ?, ?, ?)`,
      [customer_name, email, movie_name, seats, booking_date]
    );

    res.json({
      success: true,
      booking: { id: result.insertId, customer_name, email, movie_name, seats, booking_date }
    });
  } catch (err) {
    console.error('Booking insert failed:', err.message);
    res.status(500).json({ success: false, message: 'Could not save booking. Please try again.' });
  }
});

app.get('/api/bookings', requireAuthApi, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, customer_name, email, movie_name, seats, booking_date
       FROM bookings ORDER BY id DESC`
    );
    res.json({ success: true, bookings: rows });
  } catch (err) {
    console.error('Fetching bookings failed:', err.message);
    res.status(500).json({ success: false, message: 'Could not load bookings from the database.' });
  }
});

app.listen(PORT, () => {
  console.log(`Movie Ticket Booking Portal running at http://localhost:${PORT}`);
});