const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const connectDB = require('./config/db');

const seedUsers = async () => {
    try {
        await connectDB();

        // Clear existing users
        await User.deleteMany({});
        console.log('Cleared existing users');

        // Create example users
        const users = [
            {
                name: 'John Doe',
                email: 'john@example.com',
                password: 'password123'
            },
            {
                name: 'Jane Smith',
                email: 'jane@example.com',
                password: 'password123'
            }
        ];

        // Hash passwords and create users
        for (let user of users) {
            const hashedPassword = await bcrypt.hash(user.password, 10);
            await User.create({
                name: user.name,
                email: user.email,
                password: hashedPassword
            });
        }

        console.log('✅ Example users created:');
        console.log('  Email: john@example.com | Password: password123');
        console.log('  Email: jane@example.com | Password: password123');

        process.exit(0);
    } catch (error) {
        console.log('❌ Error seeding users:', error.message);
        process.exit(1);
    }
};

seedUsers();
