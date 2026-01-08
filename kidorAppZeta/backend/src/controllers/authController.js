import User from "../models/User.js";
import { generateToken } from "../middlewares/auth.js";

export const register = async (req, res) => {
  try {
    const { role, username, firstName, lastName, email, password } = req.body;
    if (!username || !email || !password || !role) {
      return res.status(400).json({ message: "Please include username, email, password and role" });
    }
    const exists = await User.findOne({ $or: [{ email }, { username }] });
    if (exists) return res.status(400).json({ message: "User already exists" });

    const user = new User({ role, username, firstName, lastName, email });
    await user.setPassword(password);
    await user.save();

    const token = generateToken(user);
    res.json({ user: { id: user._id, role: user.role, username: user.username, email: user.email }, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const login = async (req, res) => {
  try {
    const { usernameOrEmail, password } = req.body;
    const user = await User.findOne({ $or: [{ email: usernameOrEmail }, { username: usernameOrEmail }] });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });
    const ok = await user.verifyPassword(password);
    if (!ok) return res.status(400).json({ message: "Invalid credentials" });

    const token = generateToken(user);
    res.json({ user: { id: user._id, role: user.role, username: user.username, email: user.email }, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
