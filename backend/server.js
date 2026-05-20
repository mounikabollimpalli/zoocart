require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// 1. Initialize 'app' FIRST before using any middleware!
const app = express();

// Middleware
app.use(cors()); // Kept this one, removed the duplicate from the top
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Product Routes
app.use('/api/products', require('./routes/productRoutes'));

// Auth Routes
app.use('/api/auth', require('./routes/authRoutes'));

// Payment Routes
app.use('/api/payments', require('./routes/paymentRoutes'));

// Order Routes
app.use('/api/orders', require('./routes/orderRoutes'));

// Connect Database
connectDB();

// Test Route
app.get('/', (req, res) => {
    res.send('ZooCart Backend Running Successfully');
});

app.get('/zoocart.html', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/zoocart.html'));
});

// Port
const PORT = parseInt(process.env.PORT, 10) || 5000;

// Start Server
const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        const fallbackPort = PORT + 1;
        console.warn(`Port ${PORT} is already in use. Trying port ${fallbackPort} instead.`);
        app.listen(fallbackPort, () => {
            console.log(`Server running on port ${fallbackPort}`);
        }).on('error', (fallbackErr) => {
            console.error(`Could not start server on port ${fallbackPort}:`, fallbackErr.message);
        });
    } else {
        console.error('Server error:', err);
    }
});