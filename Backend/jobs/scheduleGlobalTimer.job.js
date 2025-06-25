//This job schedules a global timer that runs every minute



const { globalTimerQueue } = require('../queues/globalTimer.queue');

const scheduleGlobalTimer = async () => {
  await globalTimerQueue.add(
    'tick',
    {},
    {
      repeat: {
        every: 60 * 1000, // every 60 seconds
      },
      removeOnComplete: true,
      removeOnFail: true,
    }
  );
};

module.exports = { scheduleGlobalTimer };
