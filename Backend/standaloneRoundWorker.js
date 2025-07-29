const { roundWorker } = require('./workers/round.worker');
roundWorker({
  emit: (...args) => console.log('[standaloneRoundWorker] emit:', ...args)
});