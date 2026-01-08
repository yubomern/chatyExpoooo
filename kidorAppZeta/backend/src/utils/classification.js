// Simple rules-based "AI" classification functions

export function classifyChildByAge(age) {
  // returns a level or group
  if (age <= 2) return { group: "toddler", recommendedActivities: ["sensory_play", "music"] };
  if (age <= 4) return { group: "pre_school", recommendedActivities: ["story_time", "basic_games", "music"] };
  if (age <= 6) return { group: "early_school", recommendedActivities: ["puzzles", "educational_games", "quiz"] };
  return { group: "older", recommendedActivities: ["advanced_games", "reading"] };
}

export function classifyGameByAge(age) {
  // simple difficulty level
  if (age <= 2) return "very_easy";
  if (age <= 4) return "easy";
  if (age <= 6) return "medium";
  return "hard";
}
