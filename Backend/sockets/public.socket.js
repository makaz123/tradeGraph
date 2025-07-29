// publicSocketHandler.js
const { redis } = require('../config/redis');


async function buildCurrentRoundPayload() {
  const raw = await redis.get('currentRound');
  if (!raw) return null;

  const round = JSON.parse(raw);

  /* ensure endTime exists (60‑second round) */
  if (!round.endTime && round.startTime) {
    const startMs  = new Date(round.startTime).getTime();
    round.endTime  = new Date(startMs + 60_000).toISOString();
  }

  return { ...round, serverTime: Date.now() };
    // return { ...round, serverTime: new Date(round.startTime).getTime() };
}

module.exports = async (socket) => {
  try {
  
    const latestCandle = await redis.get('latestCandle');
    if (latestCandle) {
      socket.emit('latestCandle', JSON.parse(latestCandle));
      console.log('[Public] Sent latest candle to', socket.id);
    } else {
      console.warn('[Public] No latestCandle in Redis');
      socket.emit('latestCandle', { error: 'No candle data available' });
    }


    const payload = await buildCurrentRoundPayload();
    if (payload) {
      socket.emit('currentRound', payload);
      console.log('[Public] Sent current round to', socket.id);
    } else {
      console.warn('[Public] No currentRound in Redis for', socket.id);
    }

    /* ───── 3️⃣  Reply whenever the client asks again used for the ───── */
    socket.on('currentRound', async (_, ack /* optional */) => {
      const fresh = await buildCurrentRoundPayload();
      if (fresh) {
        ack ? ack(fresh) : socket.emit('currentRound', fresh);
      } else {
        const err = { error: 'No round found' };
        ack ? ack(err)   : socket.emit('currentRound', err);
      }
    });

 

  } catch (err) {
    console.error('[Public] Error sending initial data to', socket.id, err);
  }
};
