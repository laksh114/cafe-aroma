const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { connectDB } = require('./config/db');
const seedData = require('./data/seed');

// Load environment config
dotenv.config();

const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

// Initialize Express
const app = express();

// Security HTTP Headers
app.use(helmet());

// Stricter CORS Configuration (restrict to frontend origin)
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));

app.use(express.json({ limit: '10mb' })); // Limit body sizes to prevent payload attacks

// General Rate Limiter (Max 150 requests per 15 minutes per IP)
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 150,
  message: { message: 'Too many requests from this IP, please try again after 15 minutes.' },
  standardHeaders: true,
  legacyHeaders: false
});
app.use('/api', generalLimiter);

// Stricter Rate Limiter for OTP Requests (Max 5 attempts per 15 minutes per IP to prevent Twilio spam/brute-force)
const otpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 8,
  message: { message: 'Too many OTP attempts or verification requests. Please wait 15 minutes.' },
  standardHeaders: true,
  legacyHeaders: false
});
app.use('/api/users/otp-send', otpLimiter);
app.use('/api/users/otp-verify', otpLimiter);

// Database connection and seeding middleware (vital for Vercel serverless functions)
app.use(async (req, res, next) => {
  try {
    await connectDB();
    await seedData();
    next();
  } catch (err) {
    console.error('Database connection/seeding error in middleware:', err);
    res.status(500).json({ error: 'Database connection failed' });
  }
});

// Routes
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/menu', require('./routes/menuRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/reservations', require('./routes/reservationRoutes'));
app.use('/api/reviews', require('./routes/reviewRoutes'));
app.use('/api/gallery', require('./routes/galleryRoutes'));

// Root path check
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Cafe Aroma API' });
});

// Port configuration
const PORT = process.env.PORT || 5000;

// Connect to Database & Start Server
const startServer = async () => {
  await connectDB();
  await seedData();
  
  if (!process.env.VERCEL) {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  }
};

startServer();

module.exports = app;
