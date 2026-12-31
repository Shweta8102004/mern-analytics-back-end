
server.use('/transaction', async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        res.status(500).json({
            message: 'Database connection failed'
        });
    }
});

server.use('/transaction', transactionRoute);

module.exports = server;
