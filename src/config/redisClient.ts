import { createClient } from "redis";

const redisClient = createClient({
  socket: {
    host: "127.0.0.1",
    port: 6379,
  },
});

redisClient.on("error", (err) => {
  console.error("❌ Redis connection error:", err.message);
});

redisClient.on("connect", () => {
  console.log("✅ Redis connected successfully");
});

redisClient.on("end", () => {
  console.log("⚠️ Redis connection ended");
});

redisClient.on("reconnecting", () => {
  console.log("♻️ Redis reconnecting...");
});

process.on("SIGINT", async () => {
  try {
    console.log("🧹 Flushing all Redis cache before shutdown...");
    await redisClient.flushAll();
    await redisClient.quit();
    console.log("✅ Redis cache cleared and client closed.");
    process.exit(0);
  } catch (err) {
    console.error("Error while flushing Redis:", err);
    process.exit(1);
  }
});

(async () => {
  try {
    await redisClient.connect();
  } catch (err) {
    console.error("🚫 Failed to connect to Redis:", err);
  }
})();

export default redisClient;
