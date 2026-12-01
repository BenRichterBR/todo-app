//import mongoose
const mongoose = require('mongoose');

//export function to connect to database
exports.connectDB = async (uri) => {
    try {
        const conn = await mongoose.connect(uri);
        console.log(`Connection successful: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Database connection error: ${error.message}`);
        process.exit(1);
    }
};