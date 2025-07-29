
import { io } from 'socket.io-client';



const privateSocket = io('http://localhost:3000/private', {
  transports: ['websocket'],
  withCredentials: true,

});


privateSocket.on('connect', () => {
  console.log(' Connected to private socket:', privateSocket.id);
});

privateSocket.on('disconnect', () => {
  console.log(' Disconnected from private socket');
});

privateSocket.on('connect_error', (err) => {
  console.error(' Connection error (private):', err.message);
});

//  Custom Event Listeners
privateSocket.on('betPlaced', (data) => {
  console.log(' betPlaced event (private):', data);
});

privateSocket.on('betPlacedGlobal', (data) => {
  console.log(' betPlacedGlobal (broadcast):', data);
});

privateSocket.on('betError', (err) => {
  console.error(' betError event:', err);
});

export default privateSocket;
