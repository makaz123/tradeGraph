import React, { useEffect, useRef, useContext, useState } from 'react';

import {SocketContext} from '../context/socketContext'


//The frontend component that connects to the backend and receives global timer updates





//We have to create a function that will handle the new candle and latest candle new candle is generated every 1 minute and the latest candle is store in redis and we have to get the latest candle to user from redis and we have to update the graph with the latest candle

// Function to handle candle data updates
const handleCandleUpdate = (candleData, updateGraph) => {
  if (!candleData) return;
  
  // Convert the time to Unix timestamp (seconds)
  const timestamp = Math.floor(new Date(candleData.time).getTime() / 1000);
  
  // Format the candle data for the graph
  const formattedCandle = {
    time: timestamp,
    open: candleData.open,
    high: candleData.high,
    low: candleData.low,
    close: candleData.close
  };
  
  // Update the graph with the new candle
  updateGraph(formattedCandle);
};

export default function GlobalTimer({ onTick, onCandleUpdate }) {
  const intervalRef = useRef(null);
  const socket = useContext(SocketContext);
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    function clearTimer() {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    const handleRound = (data) => {
      const { startTime, duration, serverTime, endTime } = data || {};
      console.log('Received round event:', data);
      if (!endTime || !serverTime) {
        console.warn('Missing endTime or serverTime in round event');
        return;
      }
      const drift = Date.now() - serverTime;
      const adjustedNow = Date.now() - drift;
      let secondsLeft = Math.max(0, Math.floor((endTime - adjustedNow) / 1000));
      onTick(secondsLeft);
      console.log('Timer should reset to:', secondsLeft, 'seconds');
      clearTimer();
      intervalRef.current = setInterval(() => {
        const now = Date.now() - drift;
        secondsLeft = Math.max(0, Math.floor((endTime - now) / 1000));
        onTick(secondsLeft);
        if (secondsLeft <= 0) {
          clearTimer();
        }
      }, 1000);
    };

    // Handle timer events
    socket.on('newRound', handleRound);
    socket.on('currentRound', handleRound);

    // Handle candle events

    //newCandle is the new Candle that is generated every 1 minute
    socket.on('newCandle', (candleData) => {
      handleCandleUpdate(candleData, onCandleUpdate);
    });

    socket.on('latestCandle', (candleData) => {
      handleCandleUpdate(candleData, onCandleUpdate);
    });

    return () => {
      socket.off('newRound', handleRound);
      socket.off('currentRound', handleRound);
      socket.off('newCandle');
      socket.off('latestCandle');
      clearTimer();
    };
  }, [onTick, onCandleUpdate, socket]);

  return null; 
}
