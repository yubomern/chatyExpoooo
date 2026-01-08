// Very small rule-based quiz/chatbot endpoint
import Child from "../models/Child.js";

export const askQuizBot = async (req, res) => {
  try {
    const { question, childId } = req.body;
    if (!question) return res.status(400).json({ message: "Missing question" });

    const q = question.toLowerCase();

    // simple canned logic
    if (q.includes("age") && childId) {
      const child = await Child.findById(childId);
      if (!child) return res.json({ answer: "I don't know that child." });
      return res.json({ answer: `${child.name} is ${child.age} years old.` });
    }
    if (q.includes("music")) {
      return res.json({ answer: "Try singing simple songs: Twinkle Twinkle, Old MacDonald, and Head Shoulders Knees & Toes." });
    }
    if (q.includes("quiz") || q.includes("question")) {
      return res.json({ answer: "Here's a quiz question for a 4-year-old: What color is the sky? (A: Blue)" });
    }
    // fallback: echo + suggestion
    res.json({ answer: `I heard: "${question}". Try asking about child's age, suggested activities, or request a quiz question.` });
  } catch (err) {
    console.error(err); res.status(500).json({ message: "Server error" });
  }
};
