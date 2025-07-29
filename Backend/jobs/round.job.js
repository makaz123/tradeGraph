// This file is responsible for scheduling the round job to run every minute 

const { roundQueue } = require('../queues/round.queue');

const roundJob = async () => {
  try {
    await roundQueue.add('round', {}, {
      repeat: {
        every: 60 * 1000, // Run every 60 seconds
      },
      jobId:'round-job',
      attempts: 3, // Retry 2 more times on failure (total 3 attempts)
      backoff: {
        type: 'exponential', // You can use 'fixed' or 'exponential'
        delay: 5000 // Wait 5 seconds before retrying
      },
      removeOnComplete: true,
      removeOnFail: false // Optional: keep failed jobs for debugging
    });

    console.log('Round Job scheduled to repeat every minute');
  } catch (error) {
    console.error(`Failed to schedule round job: ${error?.message}`);
  }
};

if (require.main === module) {
  roundJob();
}

module.exports = { roundJob };
