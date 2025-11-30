import Redis from "ioredis"
import config from "."

const redisClient = () => {
    if (config.redis_url) {
        console.log(`Redis Connected`)
        return config.redis_url;
    }
    throw new Error("REDIS_URL is not defined in environment variables");

}
export const redis = new Redis(redisClient());