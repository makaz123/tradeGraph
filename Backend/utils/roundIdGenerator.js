const crypto = require('crypto');

const generateRoundId = () => {
  try {
    const timestamp = Date.now().toString();
    const random = Math.random().toString(36).substring(2, 15);
    const base = `${timestamp}-${random}`;

    const hash = crypto.createHash('sha256').update(base).digest('hex');
    const shortHash = hash.substring(0, 8); 

    const roundId = `Rnd-${timestamp}-${shortHash}`;
    return roundId;
  } catch (error) {
    console.error('Error generating roundId:', error.message);
    throw error;
  }
};

module.exports = { generateRoundId };
