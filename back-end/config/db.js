
const mongoose = require('mongoose');

let isConnected = false;

const connectDB = async () => {
    if (isConnected && mongoose.connection.readyState === 1) {
        return;
    }

    try {
        if (!process.env.MONGO_URI) {
            throw new Error('MONGO_URI is missing in environment variables');
        }

        const conn = await mongoose.connect(process.env.MONGO_URI);

        isConnected = conn.connection.readyState === 1;

        console.log('Database connected successfully');
    } catch (error) {
        isConnected = false;
        console.error('Database connection error:', error.message);
        throw error;
    }
};

module.exports = connectDB;
