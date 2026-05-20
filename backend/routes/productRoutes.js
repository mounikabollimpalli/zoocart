const express = require('express');

const router = express.Router();

const products = [

    {
        id: 1,
        name: "Premium Dog Food",
        brand: "Pedigree",
        price: 499,
        oldPrice: 699,
        category: "Dogs",
        emoji: "🐶",
        rating: 4.5
    },

    {
        id: 2,
        name: "Cat Food",
        brand: "Whiskas",
        price: 399,
        oldPrice: 599,
        category: "Cats",
        emoji: "🐱",
        rating: 4.4
    },

    {
        id: 3,
        name: "Bird Cage",
        brand: "Pet House",
        price: 1499,
        oldPrice: 1999,
        category: "Birds",
        emoji: "🦜",
        rating: 4.7
    },

    {
        id: 4,
        name: "Fish Tank",
        brand: "AquaWorld",
        price: 2499,
        oldPrice: 2999,
        category: "Fish",
        emoji: "🐠",
        rating: 4.6
    },

    {
        id: 5,
        name: "Dog Leash",
        brand: "PetCare",
        price: 299,
        oldPrice: 499,
        category: "Dogs",
        emoji: "🐕",
        rating: 4.3
    },

    {
        id: 6,
        name: "Cat Toy",
        brand: "KittyFun",
        price: 199,
        oldPrice: 299,
        category: "Cats",
        emoji: "🧶",
        rating: 4.2
    },

    {
        id: 7,
        name: "Bird Food",
        brand: "BirdLife",
        price: 349,
        oldPrice: 449,
        category: "Birds",
        emoji: "🌾",
        rating: 4.5
    },

    {
        id: 8,
        name: "Fish Food",
        brand: "AquaFeed",
        price: 249,
        oldPrice: 349,
        category: "Fish",
        emoji: "🐟",
        rating: 4.4
    },

    {
        id: 9,
        name: "Rabbit Pellet Food",
        brand: "BunnyBite",
        price: 199,
        oldPrice: 299,
        category: "Rabbits",
        emoji: "🥕",
        rating: 4.4
    },

    {
        id: 10,
        name: "Rabbit Hutch Cage",
        brand: "BunnyHome",
        price: 2499,
        oldPrice: 3999,
        category: "Rabbits",
        emoji: "🐰",
        rating: 4.3
    },

    {
        id: 11,
        name: "Reptile Heat Lamp",
        brand: "ReptoCare",
        price: 699,
        oldPrice: 999,
        category: "Reptiles",
        emoji: "🔆",
        rating: 4.1
    },

    {
        id: 12,
        name: "Turtle Tank Kit",
        brand: "AquaHome",
        price: 1499,
        oldPrice: 2299,
        category: "Reptiles",
        emoji: "🐢",
        rating: 4.2
    },

    {
        id: 13,
        name: "Pet Hair Trimmer",
        brand: "GroomPro",
        price: 1299,
        oldPrice: 1999,
        category: "Grooming",
        emoji: "✂️",
        rating: 4.5
    },

    {
        id: 14,
        name: "Dog Shampoo",
        brand: "FurFresh",
        price: 349,
        oldPrice: 499,
        category: "Grooming",
        emoji: "🛁",
        rating: 4.6
    }

];

// GET ALL PRODUCTS
router.get('/', (req, res) => {

    res.json(products);

});

module.exports = router;