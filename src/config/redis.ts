import { createClient } from 'redis';
import { logger } from '../utils/logger.js';

// Create Redis client only if REDIS_URL is configured (optional cache, app works without it)
export const redis = process.env.REDIS_URL
    ? createClient({ url: process.env.REDIS_URL})
    : null;

if (redis) {
    // Required listener: without an 'error' event handler, Node will crash if Redis disconnects
    redis.on('error', (err: Error) => {
        logger.error('Redis client error:', { message: err.message });
    });
}

// Connect to Redis explicitly during server startup (instead of top-level await)
export async function connectRedis(): Promise<void> {
    if (!redis) {
        logger.info('Redis cache disabled (REDIS_URL not configured)');
        return;     
    }

    try {
        await redis.connect();
        logger.info('Connected to Redis cache successfully');
    } catch (err) {
        const message = err instanceof Error ? err.message: String(err);
        logger.warn(`Could not connect to Redis, continuing without cache: ${message}`);
    }
}

// Generic Cache-Aside helper: returns cached JSON if available, otherwise runs loader and stores result with TTL
export async function cached<T>(
    key: string,
    ttlSeconds: number,
    loader: () => Promise<T>
): Promise<T> {
    // Only use Redis if client exists and has an active open connection
    if (redis?.isOpen) {
        const hit = await redis.get(key);
        if (hit) {
            logger.info(`Cache HIT for key: ${key}`);
            return JSON.parse(hit) as T;
        }
        logger.info(`Cache MISS for key: ${key}`);
    }

    const data = await loader();

    if (redis?.isOpen) {
        // setEx = set + expire (automatically removes stale cache after ttlSeconds)
        await redis.setEx(key, ttlSeconds, JSON.stringify(data));
    }

    return data;
}

// Invalidate one or more cache keys when underlying data changes (POST, PUT, DELETE)
export async function invalidateCache(...keys: string[]): Promise<void> {
    if (redis?.isOpen && keys.length > 0) {
        await redis.del(keys);
        logger.info(`Cache invalidated for keys: ${keys.join(', ')}`);
    }
}