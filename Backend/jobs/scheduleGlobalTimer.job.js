

const { globalTimerQueue } = require('../queues/globalTimer.queue');

const scheduleGlobalTimer = async () => {
  await globalTimerQueue.add(
    'tick',
    {},
    {
      repeat: {
        every: 2000, 
      },
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 5000, 
      },
      removeOnComplete: true,
      removeOnFail: true,
      jobId: 'global-price-tick', 
    }
  );
};

module.exports = { scheduleGlobalTimer };
