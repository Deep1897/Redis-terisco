const redisClient = require("./redisClient");

const cache = async (req, res, next) => {
  try {
    const data = await redisClient.get("users");

    if (data) {
      console.log("⚡ Cache HIT");
      return res.status(200).json({
        message: "All users (cache)",
        data: JSON.parse(data),
      });
    }

    console.log("❌ Cache MISS");
    next();
  } catch (err) {
    next(); 
  }
};

module.exports = cache;