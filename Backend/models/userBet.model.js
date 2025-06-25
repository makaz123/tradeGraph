const mongoose = require('mongoose');

const userBetSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  roundId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Round',
    required: true
  },
  betAmount: {
    type: Number,
    required: true,
    min: 100
  },
  betType: {
    type: String,
    enum: ['UP', 'DOWN'],
    required: true
  },
  betStatus: {
    type: String,
    enum: ['PENDING', 'WIN', 'LOSS'],
    default: 'PENDING'
  },
  profit: {
    type: Number,
    default: 0
  }
}, { timestamps: true });  

module.exports = mongoose.model('UserBet', userBetSchema);

//Creayte a coompound index so one user can only place on bet per round

userBetSchema.index({userId:1,roundId:1},{unique:true});
