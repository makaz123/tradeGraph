const { redis } = require("../config/redis");

async function determineAdminTarget(startingPrice) {
  const [totalUpStr, totalDownStr] = await Promise.all([
    redis.get("TotalUpAmount"),
    redis.get("TotalDownAmount"),
  ]);
  const totalUp = parseFloat(totalUpStr) || 0;
  const totalDown = parseFloat(totalDownStr) || 0;

  let targetPrice = startingPrice;
  let result;

  if (totalUp > totalDown) {
    result = "down";
  } else if (totalDown > totalUp) {
    result = "up";
  } else {
    result = "down";
  }

  return { targetPrice, result, totalUp, totalDown };
}

module.exports = { determineAdminTarget };
