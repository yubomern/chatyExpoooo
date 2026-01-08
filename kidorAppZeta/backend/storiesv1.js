// backend/routes/stories.js
const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Story schema
const StorySchema = new mongoose.Schema({
  userId: { type: String, required: true },
  userName: { type: String },
  avatar: { type: String },
  image: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  expiresAt: { type: Date, default: () => new Date(+new Date() + 24*60*60*1000) } // expires in 24h
});

const Story = mongoose.model('Story', StorySchema);

// Add story
router.post('/', async (req, res) => {
  try {
    const { userId, userName, avatar, image } = req.body;
    const story = new Story({ userId, userName, avatar, image });
    await story.save();
    res.status(201).json(story);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all active stories
router.get('/', async (req, res) => {
  try {
    const now = new Date();
    const stories = await Story.find({ expiresAt: { $gt: now } }).sort({ createdAt: -1 });
    res.json(stories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
