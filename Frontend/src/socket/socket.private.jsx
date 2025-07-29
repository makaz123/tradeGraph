import { io } from 'socket.io-client';

let socket = null;

export const getPrivateSocket = () => {
  const accessToken = localStorage.getItem('accessToken');

  if (!accessToken) {
    console.warn('[PrivateSocket] No token found');
    return null;
  }

  if (socket && socket.connected) {
    return socket;
  }

  socket = io('http://localhost:3000/private', {
    transports: ['websocket'],
    auth: {
      token: accessToken, 
    },
    reconnection: true,
    reconnectionAttempts: 5,
    timeout: 10000,
  });

  socket.on('connect', () => {
    console.log('[PrivateSocket] Connected:', socket.id);
  });

  socket.on('disconnect', () => {
    console.log('[PrivateSocket] Disconnected');
  });

  socket.on('connect_error', (err) => {
    console.error('[PrivateSocket] Connection Error:', err.message);

 
    if (err.message === 'Invalid token') {
      localStorage.removeItem('accessToken');
      console.warn('Session expired. Please login again.');
    }
  });

  // Custom Events
  socket.on('betPlaced', (data) => {
    console.log('[PrivateSocket] betPlaced:', data);
  });

  socket.on('betPlacedGlobal', (data) => {
    console.log('[PrivateSocket] betPlacedGlobal:', data);
  });

  socket.on('betError', (err) => {
    console.error('[PrivateSocket] betError:', err);
  });

  return socket;
};

export const disconnectPrivateSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
    console.log('[PrivateSocket] Manually disconnected');
  }
};
