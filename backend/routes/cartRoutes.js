const express = require('express');
const Cart = require('../models/Cart');

const router = express.Router();

// Add to Cart
router.post('/add', async (req, res) => {
    try {
        const { userId, productId, quantity } = req.body;

        let cart = await Cart.findOne({ userId });

        if (!cart) {
            cart = new Cart({
                userId,
                products: []
            });
        }
cart.products.push({
            productId,
            quantity
        });

        await cart.save();

        res.json(cart);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
router.get('/:userId', async (req, res) => {
    try {
        const cart = await Cart.findOne({
            userId: req.params.userId
        });

        res.json(cart);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;