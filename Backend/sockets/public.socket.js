module.exports = (publicNamespace) => {
  publicNamespace.on('connection', (socket) => {
    console.log('Public client connected:', socket.id);
    // You can emit candles/timer here or from your worker
  });
}; 