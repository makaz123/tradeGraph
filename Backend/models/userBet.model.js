const mongoose = require("mongoose");

const userBetSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    roundId: {
      type: String,
      required: true,
    },

    betAmount: {
      type: Number,
      required: true,
      min: 70,
    },
    
    entryPrice: {
      type: Number,
      required: false,
    },

    betType: {
      type: String,
      enum: ["UP", "DOWN"],
      required: true,
    },

    betStatus: {
      type: String,
      enum: ["PENDING", "COMPLETED", "FAILED"],
      default: "PENDING",
    },

    result: {
      type: String,
      enum: ["win", "loss", "draw"],
      default: null,
    },

    profit: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("UserBet", userBetSchema);
