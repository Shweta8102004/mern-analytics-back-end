
const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');
const transactionRoute = require('./routes/transactionRoute');

const server = express();

server.use(cors());
server.use(express.json());

// Test API
server.get('/', (req, res) => {
    res.status(200).json({
        status: true,
        message: 'Backend API is running successfully'
    });
});

// Database Connection Middleware
server.use('/transaction', async (req, res, next) => {
    try {
        await connectDB();
        console.log('MongoDB connected successfully');
        next();
    } catch (error) {
        console.error('Database connection failed:', error.message);

        res.status(500).json({
            status: false,
            message: 'Database connection failed'
        });
    }
});

// Transaction Routes
server.use('/transaction', transactionRoute);

module.exports = server;
