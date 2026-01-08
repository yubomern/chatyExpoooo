const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');

// Storage setup (local folder 'uploads')
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // make sure 'uploads' folder exists
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname)); // unique filename
  }
});

const upload = multer({ storage: storage });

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

// POST story with image upload
router.post('/v1', upload.single('image'), async (req, res) => {
  try {
    const { userId, userName, avatar } = req.body;

    if (!req.file) return res.status(400).json({ message: "No image uploaded" });

    const imagePath = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;

    const story = new Story({ userId, userName, avatar, image: imagePath });
    await story.save();
    res.status(201).json(story);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { userId, userName, avatar } = req.body;
    const imagePath = req.file.path; // multer gives the uploaded file info
    console.log(imagePath);
    const story = new Story({
      userId,
      userName,
      avatar,
      image: imagePath,
    });
    await story.save();
    res.status(201).json(story);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET active stories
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
