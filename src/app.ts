import express, { type Request, type Response } from 'express';
import helmet from 'helmet';
import path from 'node:path';
import { requestLogger } from './middlewares/loggerMiddleware.js';
import { notFound, errorHandler } from './middlewares/errorMiddleware.js';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import roomRoutes from './routes/roomRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js';

const app = express();

//----- Global middlewares (the order matters!) -----
// Set security-related HTTP headers
app.use(helmet());

// Log all incoming requests first, even if the JSON body turns out to be malformed
app.use(requestLogger);

// Parse incoming JSON payloads so they are available in req.body
app.use(express.json());

// Serve static HTML/CSS/JS files from the public/ directory (resolved relative to this file)
// express.static is Express built-in standard middleware to automatically serve a whole directory of static files
// without route code app.get() for each file.
app.use(express.static(path.join(import.meta.dirname, '..', 'public')));

//----- Routes -----
// Health check endpoint to verify that the API server is up and running (also used by Render)
app.get('/health', (_req: Request, res: Response) => {
    res.status(200).json({ status: 'OK', message: 'BookCoworkingSpace API is running' });
});

app.use(authRoutes);
app.use('/users', userRoutes);
app.use('/rooms', roomRoutes);
app.use('/bookings', bookingRoutes);

//----- Error handling middlewares (must always be registered last!) -----
// Catch-all for routes that do not match anything above (404 Not found)
app.use(notFound);

// Global error handler that catches both synchronous and async errors in Express 5
app.use(errorHandler);

export default app;
