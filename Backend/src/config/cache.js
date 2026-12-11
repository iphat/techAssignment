
import { createClient } from "redis";

const redis = createClient({
    username: "default",
    password: process.env.REDIS_PASSWORD,
    socket: {
        host: process.env.REDIS_HOST,
        port: Number(process.env.REDIS_PORT)
    }
});

redis.on("connect", () => {
    console.log("Server is connecting to Redis...");
});

redis.on("ready", () => {
    console.log("Server is connected to Redis");
});

redis.on("error", (err) => {
    console.log("Redis Client Error:", err);
});

await redis.connect();

export default redis;


// redis → npm package.
//socket → Redis connection configuration.
//host → Redis server address.
//port → Redis server port.