
module.exports.generateCandle = (prevClose = 25, direction = 'random') => {
  let change = (Math.random() - 0.5) * 0.2;
  if (direction === 'up') change = Math.abs(change);
  else if (direction === 'down') change = -Math.abs(change);
  const open = prevClose;
  const close = parseFloat((open + change).toFixed(4));
  const high = parseFloat((Math.max(open, close) + Math.random() * 0.1).toFixed(4));
  const low = parseFloat((Math.min(open, close) - Math.random() * 0.1).toFixed(4));
  return { open, close, high, low };
};