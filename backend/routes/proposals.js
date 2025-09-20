import express from "express";
import Proposal from "../models/proposal.js";

const router = express.Router();

// Submit a proposal
router.post("/", async (req, res) => {
  try {
    const proposal = await Proposal.create(req.body);
    res.status(201).json(proposal);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all proposals
router.get("/", async (req, res) => {
  try {
    const proposals = await Proposal.find()
      .populate("project")
      .populate("freelancer");
    res.json(proposals);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update a proposal
router.put("/:id", async (req, res) => {
  try {
    const proposal = await Proposal.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(proposal);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete a proposal
router.delete("/:id", async (req, res) => {
  try {
    await Proposal.findByIdAndDelete(req.params.id);
    res.json({ message: "Proposal deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
