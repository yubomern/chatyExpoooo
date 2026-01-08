import mongoose from "mongoose";
const { Schema } = mongoose;

const EventSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String },
  date: { type: String, required: true }, // yyyy-mm-dd
  time: { type: String },
  createdBy: { type: Schema.Types.ObjectId, ref: "User" },
  children: [{ type: Schema.Types.ObjectId, ref: "Child" }],
}, { timestamps: true });

export default mongoose.model("Event", EventSchema);
