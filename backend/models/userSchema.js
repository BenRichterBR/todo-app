//import mongoose
const mongoose = require('mongoose');

//schema for user account entries
const userSchema = mongoose.Schema({
    email: { type: String, required: true },
    password: { type: String, required: true },
});

//export schema
module.exports = mongoose.model('User', userSchema);