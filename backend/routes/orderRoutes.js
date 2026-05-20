const express = require('express');
const jwt = require('jsonwebtoken');
const Order = require('../models/Order');

const router = express.Router();

const authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Authorization token missing' });
    }

    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Invalid token' });
    }
};

// Place Order
router.post('/', authenticate, async (req, res) => {
    try {
        const { items, total, shipping, paymentMethod, notes } = req.body;
        if (!items || !items.length) {
            return res.status(400).json({ message: 'Cart is empty' });
        }

        const order = await Order.create({
            userId: req.user.id,
            items,
            total,
            status: paymentMethod === 'cod' ? 'Pending' : 'Paid',
            shipping: shipping || {},
            paymentMethod: paymentMethod || 'card',
            notes: notes || ''
        });

        res.status(201).json({
            message: 'Order Placed Successfully',
            order
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get current user orders
router.get('/', authenticate, async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;