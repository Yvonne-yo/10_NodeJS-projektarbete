import { logger } from '../utils/logger.js';

// Validate required environment variables at startup so the app fails fast with a clear message
export function validateEnv(): void {
    // Critical variables that have no safe fallback value
    const requiredEnvVars = ['MONGO_URI', 'JWT_SECRET'];
    const missing = requiredEnvVars.filter((key) => !process.env[key]);

    if (missing.length > 0) {
        logger.error(`Missing required environment variables: ${missing.join(', ')}`);
        process.exit(1);    // exit the application
    }

    // Optional variables with safe default values (Log a notice if a fallback value is used.)
    if (!process.env.PORT) {
        logger.warn('PORT not set in environment, defaulting to 3000');
    }
    if (!process.env.NODE_ENV) {
        logger.warn('NODE_ENV not set in environment, defaulting to development');
    }
    if (!process.env.REDIS_URL) {
        logger.warn('REDIS_URL not set in environment, running without Redis cache');
    }
}