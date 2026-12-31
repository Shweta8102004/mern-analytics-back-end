
const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');
const transactionRoute = require('./routes/transactionRoute');

const server = express();

server.use(cors());
server.use(express.json());

// Database connection middleware
server.use('/transaction', async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error('Database connection failed:', error.message);

        res.status(500).json({
            status: false,
            message: 'Database connection failed'
        });
    }
});

// Transaction routes
server.use('/transaction', transactionRoute);

// Test route
server.get('/', (req, res) => {
    res.json({
        status: true,
        message: 'Backend API is running successfully'
    });
});

module.exports = server;
