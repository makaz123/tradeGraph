// GlobalTimer.jsx
import React, { useEffect, useRef } from 'react';
import { usePublicSocket } from '../context/publicSocketContext';
import { toast } from 'react-toastify';
import useRoundListener from '../hooks/useRoundListener';

// Format and update candle data
const handleCandleUpdate = (candleData, updateGraph) => {
  const receivedAt = Date.now();
  const latency = receivedAt - candleData.sentAt;
  console.log(`The latency in new Candle ${latency} ms`);

  if (!candleData) return;
  const timestamp = Math.floor(new Date(candleData.time).getTime() / 1000);

  updateGraph({
    time: timestamp,
    open: candleData.open,
    high: candleData.high,
    low: candleData.low,
    close: candleData.close,
  });
};

export default function GlobalTimer({ onTick, onCandleUpdate, onStartingPrice }) {
  useRoundListener();

  const socket = usePublicSocket();

  const intervalRef = useRef(null);
  const lastRoundId = useRef(null);
  const onTickRef = useRef(onTick);

  useEffect(() => {
    onTickRef.current = onTick;
  }, [onTick]);

  const clearTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const handleRound = (data) => {
    if (!data?.roundId) return;


    if (!data.endTime && data.startTime) {
      const startMs = new Date(data.startTime).getTime();
      data.endTime = new Date(startMs + 60_000).toISOString(); // Assume 1-min rounds
    }

    if (!data?.serverTime) {
      data.serverTime = Date.now(); 
    }

    if (!data.endTime) return;

    // If new round, trigger startingPrice handler
    if (data.roundId !== lastRoundId.current) {
      console.log('[TIMER] New round or first round:', data.roundId);
      lastRoundId.current = data.roundId;

      if (data.startingPrice && typeof onStartingPrice === 'function') {
        onStartingPrice(data.startingPrice);
      }
    }

    // Drift correction: client time - server time
    const serverMs = new Date(data.serverTime).getTime();
    const endMs = new Date(data.endTime).getTime();
    const drift = Date.now() - serverMs;

    const sync = () => {
      const now = Date.now() - drift;
      const secs = Math.max(0, Math.floor((endMs - now) / 1000));
      onTickRef.current(secs);

      if (secs <= 0) {
        clearTimer();
      }
    };

    // Start syncing every second
    clearTimer();
    sync();
    intervalRef.current = setInterval(sync, 1000);
  };

  useEffect(() => {
    if (!socket) return;

    // Cleanup before re-attaching
    socket.off('currentRound', handleRound);
    socket.off('roundCreated', handleRound);
    socket.off('newCandle');
    socket.off('latestCandle');

    // Attach handlers
    socket.on('currentRound', handleRound);
    socket.on('roundCreated', handleRound);
    socket.on('newCandle', (d) => handleCandleUpdate(d, onCandleUpdate));
    socket.on('latestCandle', (d) => handleCandleUpdate(d, onCandleUpdate));

    const requestCurrentRound = () => {
      console.log('[TIMER] Requesting currentRound');
      socket.emit('currentRound');
    };

    if (socket.connected) {
      requestCurrentRound();
    } else {
      socket.once('connect', requestCurrentRound);
    }

    console.log('[TIMER] Subscribed to socket events');

    return () => {
      socket.off('currentRound', handleRound);
      socket.off('roundCreated', handleRound);
      socket.off('newCandle');
      socket.off('latestCandle');
      clearTimer();
      console.log('[TIMER] Cleaned up socket and timer');
    };
  }, [socket, onCandleUpdate]);

  return null;
}
