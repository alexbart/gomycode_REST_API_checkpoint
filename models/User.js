/**
 * User Schema Definition
 * This file defines how User documents are stored in MongoDB
 */

const mongoose = require("mongoose");

// Create schema
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    age: Number
});

// Export model
module.exports = mongoose.model("User", userSchema);