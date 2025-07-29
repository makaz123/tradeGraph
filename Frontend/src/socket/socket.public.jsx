




import { io } from 'socket.io-client';
import { jwtDecode } from "jwt-decode";

//  Singleton instance to ensure only one socket connection is created per tab it will be not be surviving in the case of refresh 
// This does not persist across tabs (each tab = new memory context).

// This does not survive a hard refresh (since memory resets).


let publicSocket = null;

/**
 * getPublicSocket()
 * This function initializes and returns the singleton instance of the public socket.
 * - Prevents multiple socket connections when components mount/re-render.
 * - Ensures stable connection and avoids duplicated events or listeners.
 */

export const getPublicSocket = () => {
  const accessToken = localStorage.getItem('accessToken');

  if (!accessToken) {
    console.warn('[PublicSocket] No token found');
    return null;
  }

  //  Decode userId from token
  let userId = null;
  try {
    const decoded = jwtDecode(accessToken);
    userId = decoded?.userId || decoded?.id; 
  } catch (err) {
    console.error('[PublicSocket] Invalid token:', err.message);
    return null;
  }
  //  If socket already exists (i.e., already connected once), return it
  if (publicSocket) return publicSocket;

  //  Otherwise, initialize a new socket connection
  publicSocket = io('http://localhost:3000/public', {
    transports: ['websocket'],         // Use WebSocket only (faster, no fallback)
    auth:{
      userId

    },
    reconnection: true,                // Enable automatic reconnection
    reconnectionAttempts: 5,           // Try reconnecting 5 times if disconnected
    timeout: 10000                     // Timeout after 10s if server doesn’t respond
  });

  // Built-in socket event: Fired when client successfully connects
  publicSocket.on('connect', () => {
    console.log('[PublicSocket]  Connected:', publicSocket.id);
  });

  //  Built-in socket event: Fired when client disconnects
  publicSocket.on('disconnect', () => {
    console.log('[PublicSocket]  Disconnected');
  });

  //  Built-in socket event: Fired when connection fails
  publicSocket.on('connect_error', (err) => {
    console.error('[PublicSocket]  Connection error:', err.message);
  });



  return publicSocket;
};


export const disconnectPrivateSocket =()=>{
    if(publicSocket){
        publicSocket.disconnect();
        publicSocket=null
     console.log('[PublicSocket] Manully disconnected')
    }
}

