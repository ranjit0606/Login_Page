const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const User = require("./models/User");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/LoginDb")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

app.get("/", (req, res) => {
    res.send("Backend is running");
});

app.post("/login", async (req, res) => {
    try {
        console.log("Request Received");
        console.log(req.body);
        const { email, password } = req.body;

        const user = new User({
            email,
            password
        });

        await user.save();

        console.log("User Saved");

        res.json({
            message: "login successful"
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Error"
        });
    }
});

app.listen(3005, () => {
    console.log("server running on port 3005");
});