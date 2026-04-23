const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());
app.use(express.static("public"));

// MongoDB (use cloud database like MongoDB Atlas)
mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err));

// Schema
const Donation = mongoose.model("Donation", {
    name: String,
    amount: Number
});

// Save donation
app.post("/donate", async (req, res) => {
    const d = new Donation(req.body);
    await d.save();
    res.send("Saved to database");
});

// Get donations
app.get("/donations", async (req, res) => {
    const data = await Donation.find();
    res.json(data);
});

// Use dynamic port for hosting
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});