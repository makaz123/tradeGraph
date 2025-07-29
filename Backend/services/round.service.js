const Round = require('../models/round.model');
const { generateRoundId } = require('../utils/roundIdGenerator');
const errorHandler = require('../utils/error.utils');

const createRound = async (startingPrice, startTime, endTime) => {
  try {
    const roundId = generateRoundId();

    const round = await Round.create({
      roundId,
      startTime,
      endTime,
      status: 'ongoing',
      startingPrice,
    });
    return round;
  } catch (error) {
    throw new errorHandler(error?.message, 500);
  }
};

const completeRound = async (roundId, startingPrice, endingPrice, result) => {
  try {
    const round = await Round.findOne({ roundId });

    if (!round || round.status === 'completed') return null;

    console.log(`[completeRound] Updating round ${roundId} with:`, { startingPrice, endingPrice, result }); 

    const updatedRound = await Round.findOneAndUpdate(
      { roundId },
      {
        status: 'completed',
        startingPrice,
        endingPrice,
        result,
        updatedAt: new Date(),
      },
      { new: true }
    );

    return updatedRound;
  } catch (error) {
    console.error(`[completeRound] Error updating round ${roundId}:`, error);
    return null; // Or re-throw, depending on desired behavior
  }
};

module.exports = { createRound, completeRound };