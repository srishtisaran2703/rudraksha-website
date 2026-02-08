const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname)));

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ Database Connected Successfully"))
    .catch(err => console.log("❌ Database Connection Failed:", err));

// Schema
const Inquiry = mongoose.model('Inquiry', new mongoose.Schema({
    name: String,
    email: String,
    message: String,
    date: { type: Date, default: Date.now }
}));

// Routes
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));

app.post('/api/inquiry', async (req, res) => {
    try {
        const data = new Inquiry(req.body);
        await data.save();
        res.status(200).json({ message: "Inquiry received! Our team will contact you." });
    } catch (err) {
        res.status(500).json({ message: "Something went wrong." });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));