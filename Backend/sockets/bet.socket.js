const { addBetJob } = require('../jobs/bet.job');

module.exports = (io, socket) => {

  //  Listen for "placeBet" event from frontend and data will be the bet information from the frontend 
  socket.on('placeBet', async (data) => {
    try {
      const { roundId, betType, betAmount } = data;

    
      if (!roundId || !betType || !betAmount) {
        return socket.emit('betError', {
          message: 'Missing required fields',
        });
      }

      //Get user info from socket (assume middleware has attached user)
    //   const userId = socket.user?._id;
    //   const socketId = socket.id;

    //   if (!userId) {
    //     return socket.emit('betError', {
    //       message: 'Unauthorized request',
    //     });
    //   }

      // Add job to queue
      await addBetJob({
        userId,
        roundId,
        betType,
        betAmount,
        
        // socketId,
      });

      //  Acknowledge that bet is being processed
      socket.emit('betProcessing', {
        message: 'Your bet is being processed...',
        roundId,
      });

    } catch (err) {
      console.error('[Socket:placeBet] Job creation failed:', err.message);
      socket.emit('betError', {
        message: 'Failed to place bet. Try again.',
      });
    }
  });
};
