
import { useEffect, useState } from 'react';
import { usePublicSocket } from '../context/publicSocketContext';

export default function useRoundId() {
  const socket = usePublicSocket();
  const [roundId, setRoundId] = useState(null);

  useEffect(() => {
    if (!socket) return;


    const handle = (data) => setRoundId(data?.roundId ?? null);

    socket.on('currentRound', handle);   // first packet (on connect / on request)
    socket.on('roundCreated', handle);   // every new minute otherwise it will be not updated

     //ask if we miss the packet and component mount takes time 
    if (socket.connected) socket.emit('currentRound');

    return () => {
      socket.off('currentRound', handle);
      socket.off('roundCreated', handle);
    };
  }, [socket]);

  return roundId; 
}
