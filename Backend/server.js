
require('dotenv').config();

const http= require('http');
const { Server } = require('socket.io');
const app= require('./app');

// Infrastructure
const { redis }= require('./config/redis.js');


// Job schedulers (run once at boot)
const { scheduleGlobalTimer } = require('./jobs/scheduleGlobalTimer.job');
const { candleJob }= require('./jobs/candle.job');
const { roundJob }= require('./jobs/round.job');
const { addjobToBetQueue }= require('./jobs/bet.job');
const {addResultJob}=require('./jobs/result.job.js')

// Workers (long‑running consumers)
const { globalTimerWorker } = require('./workers/globalTimer.worker');
const { candleWorker }= require('./workers/candle.worker');
const { roundWorker }= require('./workers/round.worker');
const { betWorker }= require('./workers/bet.worker');
const {resultWorker}=require('./workers/result.worker.js')


// Socket namespaces
const registerNamespaces = require('./sockets/SocketHandler.js');

(async () => {
  try {
   
    //Infrastructue check
    await redis.ping();
    console.log(' Redis connected');
 

    // Schedule BullMQ repeatble jobs
    await Promise.all([
      scheduleGlobalTimer(),// 2‑second price‑tick job
      candleJob(),// 60‑second candle‑finaliser job
      roundJob(),// betting‑round scheduler
      addjobToBetQueue(),// seed bet‑processing queue
      addResultJob()//Send result job to queue
    ]);

    //  HTTP And Socket Server
    const server = http.createServer(app);
    const io = new Server(server, {
      cors: { origin: 'http://localhost:5173', credentials: true },
    });

    // NameSpace and Worker
    registerNamespaces(io);
 
    globalTimerWorker(io);
   
    candleWorker(io);
    roundWorker(io);
    betWorker(io);
     resultWorker(io);


    const PORT = process.env.PORT || 3000;
    server.listen(PORT, () =>
      console.log(` Server & Socket.IO running on port ${PORT}`)
    );


    ['SIGINT', 'SIGTERM'].forEach(sig =>
      process.on(sig, async () => {
        console.log('\n  Shutting down gracefully…');
        await Promise.allSettled([
          io.close(),      // stop socket server
          redis.quit(),    // close Redis connection
        ]);
        process.exit(0);
      })
    );
  } catch (err) {
    console.error('Boot failed:', err);
    process.exit(1);
  }
})();
