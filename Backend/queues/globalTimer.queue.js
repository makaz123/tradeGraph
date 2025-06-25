// Import the Queue class from BullMQ
const { Queue } = require('bullmq');

// Import the Redis connection configuration
const { connection } = require('../config/redis');

// Create a new Queue instance named 'globalTimerQueue'
// This queue will handle jobs related to the global timer
// It connects to Redis using the provided connection config
// and sets default job options to automatically remove jobs
// from Redis after they are completed or failed
const globalTimerQueue = new Queue('globalTimerQueue', {
    connection,
    defaultJobOptions: {
        removeOnComplete: true, // Automatically remove job from Redis once it completes successfully
        removeOnFail: true      // Automatically remove job from Redis if it fails
    },
});

// Export the queue so it can be used in other modules (like a producer to add jobs or a worker to process them)
module.exports = { globalTimerQueue };
