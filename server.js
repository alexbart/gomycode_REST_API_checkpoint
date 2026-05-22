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