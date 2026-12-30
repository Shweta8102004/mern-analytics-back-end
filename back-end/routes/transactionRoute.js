
const express = require('express');

const router = express.Router();

const transactionController = require('../controllers/transactionController');


// CREATE
router.post('/create', transactionController.createTransaction);


// GET
router.get('/get', transactionController.getTransactions);


// UPDATE
router.put('/update/:id', transactionController.updateTransaction);


// DELETE
router.delete('/delete/:id', transactionController.deleteTransaction);


// ANALYTICS
router.get('/analytics', transactionController.getAnalytics);


module.exports = router;
