const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema(
  {
    donorName: { type: String, required: true },
    donorEmail: { type: String, required: true },
    donorPhone: { type: String, required: true },
    donationType: {
      type: String,
      enum: ["MONEY", "FOOD", "CLOTHES", "OTHER"],
      required: true,
    },
    amount: { type: Number },
    paymentMethod: {
      type: String,
      enum: ["UPI", "CARD", "CASH", "OTHER"],
      required: true,
    },
    paymentStatus: {
      type: String,
      enum: ["PENDING", "SUCCESS", "FAILED", "CANCELLED"],
      default: "PENDING",
    },
    paymentProvider: { type: String },
    notes: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Donation", donationSchema);