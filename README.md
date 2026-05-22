📚 README.md — Mongoose REST API Checkpoint
🚀 Project Overview

This project is a simple REST API built with Node.js, Express, and Mongoose.
It allows you to perform full CRUD operations on a User collection in MongoDB.

You will learn how to:

Create an Express server
Connect MongoDB using Mongoose
Create schemas and models
Build RESTful routes (GET, POST, PUT, DELETE)
Test APIs using Postman
🧱 Tech Stack
Node.js
Express.js
MongoDB
Mongoose
dotenv
📁 Project Structure
project-root/
│
├── config/
│   └── .env
│
├── models/
│   └── User.js
│
├── server.js
├── package.json
└── README.md
⚙️ Installation
1. Initialize project
npm init -y
2. Install dependencies
npm install express mongoose dotenv
🔐 Environment Variables
📄 config/.env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/rest_api_db
🧠 User Model
📄 models/User.js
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
🚀 Server Setup
📄 server.js
/**
 * REST API using Express + Mongoose
 */

const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/User");

// Load environment variables
dotenv.config({ path: "./config/.env" });

const app = express();

// Middleware to parse JSON
app.use(express.json());

/* --------------------------------------------------
   CONNECT TO DATABASE
---------------------------------------------------*/
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected"))
    .catch(err => console.error("❌ DB Error:", err));

/* --------------------------------------------------
   GET ALL USERS
---------------------------------------------------*/
app.get("/users", async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* --------------------------------------------------
   ADD NEW USER
---------------------------------------------------*/
app.post("/users", async (req, res) => {
    try {
        const newUser = new User(req.body);
        const savedUser = await newUser.save();
        res.status(201).json(savedUser);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* --------------------------------------------------
   UPDATE USER BY ID
---------------------------------------------------*/
app.put("/users/:id", async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json(updatedUser);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* --------------------------------------------------
   DELETE USER BY ID
---------------------------------------------------*/
app.delete("/users/:id", async (req, res) => {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.id);
        res.status(200).json(deletedUser);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* --------------------------------------------------
   START SERVER
---------------------------------------------------*/
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
🧪 Testing with Postman
📌 Endpoints
1. Get all users
GET http://localhost:3000/users
2. Add user
POST http://localhost:3000/users

Body (JSON):

{
  "name": "Alex",
  "email": "alex@gmail.com",
  "age": 25
}
3. Update user
PUT http://localhost:3000/users/:id
4. Delete user
DELETE http://localhost:3000/users/:id