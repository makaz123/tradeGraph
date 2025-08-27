// hooks/useRoundListener.js
import { useEffect, useRef, useCallback } from 'react';
import { toast } from 'react-toastify';
import { usePublicSocket } from '../context/publicSocketContext';

export default function useRoundListener() {
  const socket = usePublicSocket();
  const shownRoundIds = useRef(new Set());




  const showToast = useCallback((roundId, label) => {
    if (document.visibilityState !== 'visible') return; 


 

    toast.info(`${label} #${roundId}`, { toastId: roundId });
  }, []);

  const handleRound = useCallback((data, label) => {
    const { roundId } = data || {};
    if (!roundId || shownRoundIds.current.has(roundId)) return;

    shownRoundIds.current.add(roundId);
    showToast(roundId, label);
  }, [showToast]);

  useEffect(() => {
    if (!socket) return;

    socket.on('roundCreated', (data) => handleRound(data, ' New round started'));
    socket.on('currentRound', (data) => handleRound(data, ' Current round'));

    return () => {
      socket.off('roundCreated', (data) => handleRound(data, ' New round started'));
      socket.off('currentRound', (data) => handleRound(data, ' Current round'));
    };
  }, [socket, handleRound]);
}
