import {io} from 'socket.io-client';

// Replace this with a valid JWT token from your backend
const accessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODViOTJlMzg5YTAxNjcwNDMwYmQzNTMiLCJpYXQiOjE3NTA4NDUwNjMsImV4cCI6MTc1MDg0ODY2M30.j1DZv5ttdjQ6QAxhlovYdi0nWG2MQS9yYk3KtHod5dI';

const socket = io('http://localhost:3000/private', {
  withCredentials: true,
  extraHeaders: {
    cookie: `accessToken=${accessToken}`
  }
});

socket.on('connect', () => {
  console.log('Connected:', socket.id);
});

socket.on('disconnect', () => {
  console.log('Disconnected');
});

socket.on('connect_error', (err) => {
  console.error('Connection error:', err.message);
});