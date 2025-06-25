const { Worker } = require('bullmq');
const { betQueue } = require('../queues/bet.queue');
const { createBet } = require('../services/bet.service');
const { redis, connection } = require('../config/redis');


const betWorker = async (io) => {
  try {
    const worker = new Worker(

      'betQueue',
      async (job) => {
        if (job.name === 'placeBetJob') {
          try {
            const { userId, roundId, betType, betAmount, socketId } = job.data;
            
            
            //We are storing pending status in redis as well
            //Fast feedbacack to the user(Bet is being processed)
            //if mongodb is slow,we can still show the user that their bet is being processed
            //User Refresh the page and see the bet in redis in the pending state



            //  Call the service to process the bet
            const result = await createBet({ userId, roundId, betType, betAmount });

            //  Send success response to correct user via socketId
            io.to(socketId).emit('betPlaced', result);
            console.log(`Bet placed successfully for user ${userId} in round ${roundId}`);

          } catch (err) {
            console.error('Worker: Failed to process bet:', err.message);
            io.to(job.data.socketId).emit('betError', { message: err.message });
          }
        }
      },
      { connection }
    );

    console.log('✅ Bet Worker started...');
  } catch (error) {
    console.error(` Failed to start bet worker: ${error.message}`);
  }
};

module.exports = { betWorker };
