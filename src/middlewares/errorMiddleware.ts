import type { RequestHandler, ErrorRequestHandler } from 'express';
import { logger } from '../utils/logger.js';

// Catch-all middleware for requests that do not match any defined route (404 Not Found)
export const notFound: RequestHandler = (req, res) => {
    res.status(404).json({ error: `Not found: ${req.method} ${req.originalUrl}` });
};

// Global error-handling middleware. Express recognizes error handlers by their 4 parameters (err, req, res, next).
// In Express 5, rejected promises in async route handlers are automatically forwarded here.
export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
    // If response headers have already been sent to the client, delegate to Express's default error handler
    // The status code can't be changed, so then let Express close the connection.
    if (res.headersSent) {
        return next(err);
    }

    // Handle malformed JSON payloads sent in the request body (caught by express.json())
    if (err.type === 'entity.parse.failed') {
        res.status(400).json({ error: 'Invalid JSON in request body' });
        return;
    }

    // Handle custom client errors (4xx) thrown by the server's validation or business logic
    if (typeof err.status === 'number' && err.status >= 400 && err.status < 500) {
        res.status(err.status).json({ error: err.message});
        return;
    }

    // Log unexpected server errors with stack trace for debugging, but return a safe generic message to the client
    logger.error(err.message || 'Unknown error', { stack: err.stack, url: req.originalUrl });
    res.status(500).json({ error: 'Internal server error' });
};


