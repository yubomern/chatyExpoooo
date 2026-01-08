import User from "../models/User.js";
import Child from "../models/Child.js";
import { classifyChildByAge } from "../utils/classification.js";

export const createParent = async (req, res) => {
  try {
    const { username, firstName, lastName, email, role = "parent", password } = req.body;
    if (!username || !email || !password) return res.status(400).json({ message: "Missing fields" });

    const existing = await User.findOne({ $or: [{ email }, { username }] });
    if (existing) return res.status(400).json({ message: "User exists" });

    const user = new User({ role, username, firstName, lastName, email });
    await user.setPassword(password);
    if (req.file) user.imageProfile = req.file.filename;
    await user.save();
    res.json(user);
  } catch (err) {
    console.error(err); res.status(500).json({ message: "Server error" });
  }
};

export const getParents = async (req, res) => {
  const parents = await User.find({ role: "parent" }).populate("children");
  res.json(parents);
};

export const assignChildToParent = async (req, res) => {
  try {
    const { parentId, childId } = req.body;
    const parent = await User.findById(parentId);
    const child = await Child.findById(childId);
    if (!parent || !child) return res.status(404).json({ message: "Parent or child not found" });

    child.assignedToParent = parent._id;
    await child.save();

    parent.children = parent.children || [];
    if (!parent.children.includes(child._id)) parent.children.push(child._id);
    await parent.save();

    res.json({ parent, child });
  } catch (err) {
    console.error(err); res.status(500).json({ message: "Server error" });
  }
};
