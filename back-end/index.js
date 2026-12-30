
const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');
const transactionRoute = require('./routes/transactionRoute');

const server = express();

server.use(cors());
server.use(express.json());

server.use('/transaction', transactionRoute);

connectDB();

module.exports = server;
