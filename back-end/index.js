
const dotenv = require('dotenv');

dotenv.config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');

const transactionRoute = require('./routes/transactionRoute');


// EXPRESS SERVER

const server = express();


// MIDDLEWARE

server.use(cors());

server.use(express.json());


// ROUTES

server.use('/transaction', transactionRoute);


// DATABASE CONNECTION

connectDB();


// SERVER

const PORT = process.env.PORT || 7055;

server.listen(PORT, () => {
    console.log(`Server started listening on port ${PORT}`);
});
