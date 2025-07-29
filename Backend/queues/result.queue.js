const { Queue } = require("bullmq");
const { connection } = require("../config/redis");

const resultQueue = new Queue("resultQueue", {
  connection,
  defaultJobOptions: {
    removeOnComplete: true,
    removeOnFail: true,
  },
});
module.exports = { resultQueue };
