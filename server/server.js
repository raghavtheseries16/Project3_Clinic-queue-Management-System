const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('client')); 

// 1. MongoDB Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/clinicQueue')
.then(() => console.log("System Connected to Database"))
.catch(err => console.error("Database Connection Failed:", err));

// 2. Schema: Data kaise store hoga
const queueSchema = new mongoose.Schema({
    id: { type: String, default: "MAIN_QUEUE" },
    currentWaiters: { type: Number, default: 0 },
    servingToken: { type: Number, default: 0 },
    totalTokensIssued: { type: Number, default: 0 }
});

const Queue = mongoose.model('Queue', queueSchema);

// Initial Setup: Agar DB khali hai toh ek record bana do
async function initQueue() {
    const existing = await Queue.findOne({ id: "MAIN_QUEUE" });
    if (!existing) {
        await Queue.create({ id: "MAIN_QUEUE" });
    }
}
initQueue();


app.get('/api/status', async (req, res) => {
    try {
        const status = await Queue.findOne({ id: "MAIN_QUEUE" });
        res.json({
            currentWaiters: status.currentWaiters,
            servingToken: status.servingToken,
            totalTokensIssued: status.totalTokenIssued
        });
    } catch (err) {
        res.status(500).json({ error: "DB Error" });
    }
});


app.post('/api/queue/add', async (req, res) => {
    try {
        const update = await Queue.findOneAndUpdate(
            { id: "MAIN_QUEUE" },
            { $inc: { currentWaiters: 1, totalTokensIssued: 1 } },
            { new: true }
        );
        res.json(update);
    } catch (err) {
        res.status(500).json({ error: "Could not add patient" });
    }
});


app.post('/api/queue/next', async (req, res) => {
    try {
        const queue = await Queue.findOne({ id: "MAIN_QUEUE" });
        if (queue.currentWaiters > 0) {
            const update = await Queue.findOneAndUpdate(
                { id: "MAIN_QUEUE" },
                { $inc: { currentWaiters: -1, servingToken: 1 } },
                { new: true }
            );
            res.json(update);
        } else {
            res.status(400).json({ message: "Queue is already empty" });
        }
    } catch (err) {
        res.status(500).json({ error: "Update failed" });
    }
});


app.post('/api/queue/reset', async (req, res) => {
    try {
        const reset = await Queue.findOneAndUpdate(
            { id: "MAIN_QUEUE" },
            { currentWaiters: 0, servingToken: 0, totalTokensIssued: 0 },
            { new: true }
        );
        res.json(reset);
    } catch (err) {
        res.status(500).json({ error: "Reset failed" });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));