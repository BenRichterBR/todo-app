//import mongoose
const mongoose = require('mongoose');

//schema for to-do entries
const todoSchema = mongoose.Schema({
    description: { type: String, required: true }
});

//export schema
module.exports = mongoose.model('ToDo', todoSchema);