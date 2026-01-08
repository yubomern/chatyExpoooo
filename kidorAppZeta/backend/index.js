const express = require("express");
const http = require("http");
const cors = require("cors");
const bodyParser = require("body-parser");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const helmet = require("helmet");
const mongoose = require("mongoose");
require("dotenv").config();
const multer = require('multer');
const User = require("./models/User");
const Message = require("./models/Message");
const storiesRoute = require('./stories');
const app = express();
app.use(helmet());
app.use(cors());
app.use(bodyParser.json());
app.use('/uploads', express.static('uploads')); // allow access to uploaded images
const server = http.createServer(app);
const { Server } = require("socket.io");

// SOCKET.IO allow all
const io = new Server(server, { cors: { origin: "*" } });

const JWT_SECRET = process.env.JWT_SECRET;

// ----------------------------------------
// MONGO CONNECTION
// ----------------------------------------
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.error("Mongo Error:", err));

// Online users
const online = {}; // { userId: socketId }

// ----------------------------------------
// AUTH ROUTES
// ----------------------------------------
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!email || !password || !name)
      return res.status(400).json({ error: "Missing fields" });

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ error: "Email already used" });

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      passwordHash,
      avatar: `https://i.pravatar.cc/150?u=${email}`,
    });

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "7d" });

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
      },
    });

  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(400).json({ error: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "7d" });

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
      },
    });

  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// ----------------------------------------
// USERS LIST
// ----------------------------------------
app.get("/api/users", async (req, res) => {
  const users = await User.find({}, { passwordHash: 0 });
  res.json(users);
});

// ----------------------------------------
// EDIT PROFILE
// ----------------------------------------
app.put("/api/users/:id", async (req, res) => {
  const { id } = req.params;
  const { name, avatar } = req.body;

  try {
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ error: "User not found" });

    user.name = name || user.name;
    user.avatar = avatar || user.avatar;
    await user.save();

    res.json({ message: "Profile updated", user });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});
app.use('/api/stories', storiesRoute);
// ----------------------------------------
// FETCH MESSAGES FOR A ROOM
// ----------------------------------------
app.get("/api/rooms/:roomId/messages", async (req, res) => {
  const { roomId } = req.params;
  const msgs = await Message.find({ roomId }).sort({ createdAt: 1 });
  res.json(msgs);
});

// ----------------------------------------
// SOCKET.IO EVENTS
// ----------------------------------------
io.on("connection", (socket) => {
  console.log("socket connected", socket.id);

  socket.on("authenticate", async (token) => {
    try {
      const payload = jwt.verify(token, JWT_SECRET);
      const user = await User.findById(payload.id);
      if (!user) { socket.emit("unauthorized"); return socket.disconnect(); }

      socket.userId = user._id.toString();
      online[socket.userId] = socket.id;

      io.emit("presence", { userId: socket.userId, online: true });
      socket.join(socket.userId);

      console.log(user.name, "authenticated");
    } catch (err) {
      socket.emit("unauthorized");
      socket.disconnect();
    }
  });

  socket.on("join", (roomId) => {
    socket.join(roomId);
    console.log(socket.id, "joined", roomId);
  });

  socket.on("message", async (payload) => {
    const { roomId, text, from, to } = payload;
    const msg = await Message.create({ roomId, text, from, to });
    io.to(roomId).emit("message", msg);
  });

  socket.on("typing", ({ roomId, userId, typing }) => {
    socket.to(roomId).emit("typing", { userId, typing });
  });

  socket.on("disconnect", () => {
    if (socket.userId) {
      delete online[socket.userId];
      io.emit("presence", { userId: socket.userId, online: false });
    }
    console.log("socket disconnected", socket.id);
  });
});

// ----------------------------------------
const PORT = 5001;
server.listen(PORT, () => console.log("Server running on port", PORT));
