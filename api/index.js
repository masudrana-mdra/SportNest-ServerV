require('dotenv').config();
const app = require('../app');
const connectDB = require('../database/connection');

// Vercel Serverless Function handler
module.exports = async (req, res) => {
    try {
        // Connect to MongoDB (reuses cached connection if active)
        await connectDB();
    } catch (error) {
        console.error('Database connection error in serverless handler:', error.message);
    }
    
    // Delegate request and response handling to the Express application
    return app(req, res);
};
