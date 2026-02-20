import redisClient from "../config/redis.js";
import { nanoid } from "nanoid";

export const createShortUrl = async (originalUrl) => {
  const shortCode = nanoid(6);
  await redisClient.set(shortCode, originalUrl);
  return shortCode;
};

export const getOriginalUrl = async (code) => {
  return await redisClient.get(code);
};