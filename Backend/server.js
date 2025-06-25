const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const { scheduleGlobalTimer } = require('./jobs/scheduleGlobalTimer.job');
const { globalTimerWorker } = require('./workers/globalTimer.worker');
const { candleJob } = require('./jobs/candle.job');
const { candleWorker } = require('./workers/candle.worker');

const registerNamespaces = require('./sockets/index');
const app = require('./app');

// Create HTTP server and bind Socket.IO
const server = http.createServer(app);

//Powerhouse for real-time communication
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173', // Your frontend URL
    credentials: true                // Allow cookie to be sent
  }
});

// Register all namespaces and their handlers
registerNamespaces(io);

// Start the global timer worker and emit to the public namespace
const publicNamespace = io.of('/public');
globalTimerWorker(io, publicNamespace);

//  Start all workers that need Socket.IO
candleWorker(io);

//  Schedule jobs
scheduleGlobalTimer();
candleJob();

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(` Server is running on port ${PORT}`);
});
