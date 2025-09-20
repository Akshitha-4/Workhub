import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  client: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  description: String,
  status: { type: String, enum: ["open", "assigned", "completed"], default: "open" }
}, { timestamps: true });

export default mongoose.model("Project", projectSchema);
