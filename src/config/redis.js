const { createClient } = require("redis");

const redis = createClient({
  url: process.env.REDIS_URL,
});

redis.on("error", (err) => {
  console.log("Redis Error:", err);
});

const connectRedis = async () => {
  try {
    await redis.connect();
    console.log("Redis Connected");
  } catch (error) {
    console.log("Redis Connection Error:", error);
  }
};

module.exports = redis;
module.exports.connectRedis = connectRedis;






// const { createClient } = require("redis");

// const redis = createClient({
//   url: process.env.REDIS_URL,
// });

// redis.on("error", (err) => {
//   console.log("Redis Error:", err);
// });

// const connectRedis = async () => {
//   await redis.connect();
//   console.log("Redis Connected");
// };

// module.exports = { redis, connectRedis }

