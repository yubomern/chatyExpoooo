import mongoose from "mongoose";
const Schema = mongoose.Schema;

const childSchema = new Schema({
  name: { type: String, required: true },
  firstName: { type: String },
  lastName: { type: String },
  age: { type: Number, required: true },
  score: { type: Number, default: 0 },
  level: { type: String },
  imagePic: { type: String },
  location: {
    lng: { type: Number },
    lat: { type: Number }
  },
  videoStory: { type: String },
  game_score: { type: Number, required: false, default: null },
  quiz_score: { type: Number, required: false, default: null },
  assignedToParent: { type: Schema.Types.ObjectId, ref: "User", default: null }
}, { timestamps: true });

export default mongoose.model("Child", childSchema);
