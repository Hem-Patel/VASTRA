//redis is key-value Store
import Redis from "ioredis";
import dotenv from "dotenv";

dotenv.config();

export const redis = new Redis(process.env.Upstash_redis_url);
await redis.set('foo', 'bar');

