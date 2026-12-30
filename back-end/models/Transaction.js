
const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({

    title: {
        type: String
    },

    type: {
        type: String,
        required: true,
        enum: ['income', 'expense']
    },

    amount: {
        type: Number,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    date: {
        type: Date,
        default: Date.now
    },

    description: {
        type: String
    }

}, {
    timestamps: true
});

const Transaction = mongoose.model(
    'Transaction',
    transactionSchema
);

module.exports = Transaction;
