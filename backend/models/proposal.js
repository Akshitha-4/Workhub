import mongoose from "mongoose";

const proposalSchema = new mongoose.Schema({
  project: { type: mongoose.Schema.Types.ObjectId, ref: "Project", required: true },
  freelancer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  message: String,
  bidAmount: Number
}, { timestamps: true });

export default mongoose.model("Proposal", proposalSchema);
