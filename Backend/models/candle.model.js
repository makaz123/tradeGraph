const mongoose = require('mongoose');

const candleSchema = new mongoose.Schema({
  time: {
    type: Date,
    required: true,
    unique: true // still okay to keep unique for 1-min interval candles
  },
  open: {
    type: Number,
    required: true
  },
  close: {
    type: Number,
    required: true
  },
  high: {
    type: Number,
    required: true
  },
  low: {
    type: Number,
    required: true
  },
  //TTL for the candles Date type is required and we have to set the exact time not time in miliseconds
  //We have to set the exact time not time in milliseconds
  
  expiresAt: {
    type: Date,
    default: () => new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days in the future
    index: { expires: 0 } // TTL starts from this field
  }
}, { timestamps: true });

const Candle = mongoose.model('Candle', candleSchema);

module.exports = Candle;
