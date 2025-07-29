//Socket analysis
// io() → Powerhouse that supplies electricity (real-time communication).

// 'http://localhost:3000' → The location of the powerhouse (your backend server).

// socket → A house in the town that gets electricity (a unique frontend connection).

// credentials: true → The house shows ID (sends cookies/session).

// transports: ['websocket'] → Uses underground cable (WebSocket only, fast and stable).


// This code connects your frontend (the house) to your backend server (the powerhouse) using a direct wire (WebSocket). Once connected, they can send and receive real-time messages instantly.

//Backend (Powerhouse) socket server is running there only you can connect it from the frontend (House) using the socket.io client library.



//This io is not same as the io in the backend,the io in backend is the main powerHouse and in frontend this io is like a  's like the house plugging into the grid0


import {io} from 'socket.io-client';

// Connect to the /public namespace for public events (timer, candles)
const socket = io('http://localhost:3000/public', {
    transports: ['websocket'],
});

socket.on('connect',()=>{
    console.log('Connected to the server User socket is is ',socket.id)

})
socket.on('disconnect',()=>{
    console.log('Disconnected to the server User socket is is ',socket.id)
})

export default socket;


