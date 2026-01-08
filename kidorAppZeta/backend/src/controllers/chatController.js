import ChatMessage from "../models/ChatMessage.js";
import User from "../models/User.js";

export const sendMessage = async (req, res) => {
  try {
    const { from, to, message } = req.body;
    if (!from || !to || !message) return res.status(400).json({ message: "Missing fields" });
    const chat = new ChatMessage({ from, to, message });
    await chat.save();
    const populated = await ChatMessage.findById(chat._id).populate("from to", "username firstName lastName imageProfile");
    res.json(populated);
  } catch (err) {
    console.error(err); res.status(500).json({ message: "Server error" });
  }
};

export const getConversation = async (req, res) => {
  try {
    const { userA, userB } = req.params; // /api/chat/:userA/:userB
    const messages = await ChatMessage.find({
      $or: [
        { from: userA, to: userB },
        { from: userB, to: userA }
      ]
    }).sort({ createdAt: 1 }).populate("from to", "username firstName lastName imageProfile");
    res.json(messages);
  } catch (err) {
    console.error(err); res.status(500).json({ message: "Server error" });
  }
};

export const getLatestForUser = async (req, res) => {
  try {
    const userId = req.params.userId;
    // messages where user is participant
    const messages = await ChatMessage.find({ $or: [{ from: userId }, { to: userId }] })
      .sort({ createdAt: -1 })
      .limit(100)
      .populate("from to", "username firstName lastName imageProfile");
    res.json(messages);
  } catch (err) {
    console.error(err); res.status(500).json({ message: "Server error" });
  }
};
