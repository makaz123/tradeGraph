//This is model for the round of the game

const mongoose = require("mongoose");

//Indexes are used to speed up query performance by reducing the time complexity from O(n) to O(log n), thanks to Binary-Tree structures. But they come at the cost of slower writes and more memory/disk usage. That’s why we don’t index everything
//MongoDB inserts are typically O(1) because documents are just appended. But the real-world cost can go up to O(log n × k) where k is the number of indexed fields, because each index must be updated. That’s why in write-heavy systems, we carefully choose only the essential indexes to maintain O(1)-like performance

const roundSchema = new mongoose.Schema(
  {
    roundId: {
      type: String,
      unique: true,
      required: true,
      index: true,
    },
    startTime: {
      type: Date,
      required: true,
    },
    endTime: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ["ongoing", "completed", "ended"],
      default: "ongoing",
      index: true,
    },
    result: {
      type: String,
      enum: ["up", "down", "null"],
      default: "null",
    },
    isExpired: {
      type: Boolean,
      default: false,
    },
    candleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Candle",
    },
    startingPrice: {
      type: Number,
      required: true,
    },
    endingPrice: {
      type: Number,
    },
  },
  { timestamps: true }
);

const Round = mongoose.model("Round", roundSchema);
module.exports = Round;
