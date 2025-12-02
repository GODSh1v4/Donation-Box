const express = require("express");
const Donation = require("../models/Donation");

const router = express.Router();

// create a donation
router.post("/", async (req, res) => {
  try {
    const donation = new Donation(req.body);
    const saved = await donation.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// get all donations
router.get("/", async (req, res) => {
  try {
    const items = await Donation.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// update payment status manually
router.patch("/:id/status", async (req, res) => {
  try {
    const { paymentStatus } = req.body;
    const updated = await Donation.findByIdAndUpdate(
      req.params.id,
      { paymentStatus },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
