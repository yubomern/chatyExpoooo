import Child from "../models/Child.js";
import User from "../models/User.js";
import { classifyChildByAge, classifyGameByAge } from "../utils/classification.js";

export const createChild = async (req, res) => {
  try {
    const data = req.body;
    if (req.file) data.imagePic = req.file.filename;
    data.age = Number(data.age || 0);
    // auto-level by age classification
    const classification = classifyChildByAge(data.age);
    data.level = classification.group;

    const child = new Child(data);
    await child.save();
    res.json(child);
  } catch (err) {
    console.error(err); res.status(500).json({ message: "Server error" });
  }
};

export const getChildren = async (req, res) => {
  const children = await Child.find().populate("assignedToParent");
  res.json(children);
};

export const getChild = async (req, res) => {
  const child = await Child.findById(req.params.id);
  if (!child) return res.status(404).json({ message: "Child not found" });
  res.json(child);
};

export const updateChild = async (req, res) => {
  try {
    const child = await Child.findById(req.params.id);
    if (!child) return res.status(404).json({ message: "Child not found" });
    Object.assign(child, req.body);
    if (req.file) child.imagePic = req.file.filename;
    if (req.body.age) {
      const classification = classifyChildByAge(Number(req.body.age));
      child.level = classification.group;
    }
    await child.save();
    res.json(child);
  } catch (err) {
    console.error(err); res.status(500).json({ message: "Server error" });
  }
};

export const deleteChild = async (req, res) => {
  try {
    const child = await Child.findByIdAndDelete(req.params.id);
    if (!child) return res.status(404).json({ message: "Child not found" });
    // remove from parent's children array if assigned
    if (child.assignedToParent) {
      await User.findByIdAndUpdate(child.assignedToParent, { $pull: { children: child._id } });
    }
    res.json({ message: "Deleted" });
  } catch (err) {
    console.error(err); res.status(500).json({ message: "Server error" });
  }
};

export const gameClassificationForChild = (req, res) => {
  const { age } = req.body;
  const difficulty = classifyGameByAge(Number(age || 0));
  res.json({ difficulty });
};


// get activity + scores for a child
export const childActivity = async (req, res) => {
  try {
    const childId = req.params.id;
    const child = await Child.findById(childId).lean();
    if (!child) return res.status(404).json({ message: "Child not found" });

    // for now: build an activity summary from fields
    const activity = {
      id: child._id,
      name: child.name,
      age: child.age,
      level: child.level,
      score: child.score || 0,
      game_score: child.game_score || 0,
      quiz_score: child.quiz_score || 0,
      history: [
        // fallback synthetic history — replace with real records when you store them
        { date: new Date(), type: "quiz", result: child.quiz_score || null },
        { date: new Date(), type: "game", result: child.game_score || null },
      ]
    };
    res.json(activity);
  } catch (err) { console.error(err); res.status(500).json({ message: "Server error" }); }
};
