import './config/env.js'
import dotenv from "dotenv";
import app from "./app.js";
import { connectRedis } from "./config/redis.js";

const PORT = 3000;

dotenv.config();

try {
  await connectRedis();
  console.log("Redis connected successfully");

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });

} catch (error) {
  console.error("Failed to start server:", error);
}