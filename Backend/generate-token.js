const jwt = require('jsonwebtoken');

// Replace with a real userId from your database
const token = jwt.sign(
  { userId: '685b92e389a01670430bd353' },
  'Srijan26', // Your JWT_SECRET
  { expiresIn: '1h' }
);

console.log(token);