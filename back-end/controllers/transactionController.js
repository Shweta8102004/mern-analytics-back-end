
const Transaction = require('../models/Transaction');


// 1. CREATE TRANSACTION

exports.createTransaction = async (req, res) => {
    try {

        const transaction = await Transaction.create(req.body);

        res.json({
            status: true,
            message: 'Transaction created successfully !!',
            data: transaction
        });

    } catch (error) {

        console.log('Error while creating:', error.message);

        res.status(500).json({
            status: false,
            message: error.message
        });
    }
};


// 2. GET TRANSACTIONS

exports.getTransactions = async (req, res) => {
    try {

        const { type, category } = req.query;

        const filter = {};

        if (type) {
            filter.type = type;
        }

        if (category) {
            filter.category = category;
        }

        const transactions = await Transaction
            .find(filter)
            .sort({ date: -1 });

        res.json({
            status: true,
            data: transactions
        });

    } catch (error) {

        console.log('Error while getting transactions:', error.message);

        res.status(500).json({
            status: false,
            message: error.message
        });
    }
};


// 3. UPDATE TRANSACTION

exports.updateTransaction = async (req, res) => {
    try {

        const id = req.params.id;

        const transaction = await Transaction.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!transaction) {
            return res.status(404).json({
                status: false,
                message: 'Transaction not found !!'
            });
        }

        res.json({
            status: true,
            message: 'Transaction updated successfully !!',
            data: transaction
        });

    } catch (error) {

        console.log('Error while updating:', error.message);

        res.status(500).json({
            status: false,
            message: error.message
        });
    }
};


// 4. DELETE TRANSACTION

exports.deleteTransaction = async (req, res) => {
    try {

        const id = req.params.id;

        const transaction = await Transaction.findByIdAndDelete(id);

        if (!transaction) {
            return res.status(404).json({
                status: false,
                message: 'Transaction not found !!'
            });
        }

        res.json({
            status: true,
            message: 'Transaction deleted successfully !!'
        });

    } catch (error) {

        console.log('Error while deleting:', error.message);

        res.status(500).json({
            status: false,
            message: error.message
        });
    }
};


// 5. GET ANALYTICS

exports.getAnalytics = async (req, res) => {
    try {

        const analytics = await Transaction.aggregate([

            {
                $facet: {

                    // SUMMARY

                    summary: [
                        {
                            $group: {
                                _id: null,

                                totalIncome: {
                                    $sum: {
                                        $cond: [
                                            { $eq: ['$type', 'income'] },
                                            '$amount',
                                            0
                                        ]
                                    }
                                },

                                totalExpense: {
                                    $sum: {
                                        $cond: [
                                            { $eq: ['$type', 'expense'] },
                                            '$amount',
                                            0
                                        ]
                                    }
                                },

                                avgIncome: {
                                    $avg: {
                                        $cond: [
                                            { $eq: ['$type', 'income'] },
                                            '$amount',
                                            null
                                        ]
                                    }
                                },

                                avgExpense: {
                                    $avg: {
                                        $cond: [
                                            { $eq: ['$type', 'expense'] },
                                            '$amount',
                                            null
                                        ]
                                    }
                                }
                            }
                        },
                        {
                            $project: {
                                _id: 0,
                                totalIncome: 1,
                                totalExpense: 1,

                                netBalance: {
                                    $subtract: [
                                        '$totalIncome',
                                        '$totalExpense'
                                    ]
                                },

                                avgIncome: 1,
                                avgExpense: 1
                            }
                        }
                    ],

                    // CATEGORY

                    category: [
                        {
                            $group: {
                                _id: {
                                    category: '$category',
                                    type: '$type'
                                },

                                count: {
                                    $sum: 1
                                },

                                total: {
                                    $sum: '$amount'
                                }
                            }
                        },
                        {
                            $project: {
                                _id: 0,
                                count: 1,
                                category: '$_id.category',
                                type: '$_id.type',
                                total: 1
                            }
                        }
                    ]
                }
            },

            {
                $project: {
                    summary: {
                        $arrayElemAt: ['$summary', 0]
                    },
                    category: 1
                }
            }

        ]);

        const result = analytics[0] || {};

        // FINAL RESPONSE

        res.json({
            status: true,

            data: {

                // SUMMARY FIRST

                summary: result.summary || {
                    totalIncome: 0,
                    totalExpense: 0,
                    netBalance: 0,
                    avgIncome: 0,
                    avgExpense: 0
                },

                // CATEGORY SECOND

                category: result.category || []
            }
        });

    } catch (error) {

        console.log('Error while getting analytics:', error.message);

        res.status(500).json({
            status: false,
            message: error.message
        });
    }
};
