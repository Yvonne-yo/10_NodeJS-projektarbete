import type { RequestHandler } from 'express';
import { logger } from '../utils/logger.js';

// Middleware that logs every incoming HTTP request and its response time.
// Typed with Express's RequestHandler for full TypeScript safety on req, res, and next.
export const requestLogger: RequestHandler = (req, res, next) => {
    // Use performance.now() instead of Date.now() for a monotonic, high-precision timer
    const startedAt = performance.now();

    // Listen for the 'finish' event on the response stream, which fires once the response is sent
    res.on('finish', () => {
        const msDuration = Math.round(performance.now() - startedAt);
        logger.info(`${req.method} ${req.originalUrl} ${res.statusCode} ${msDuration} ms`);
    });

    // Pass control to the next middleware or route handler
    next();
};