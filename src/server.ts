import { validateEnv } from './config/env.js';
import app from './app.js';
import { connectDB } from './config/db.js';
import { connectRedis } from './config/redis.js';
import { logger } from './utils/logger.js';
import { seedSuperAdmin } from './utils/seedAdmin.js';


// process.env values are always strings (or undefined), so convert PORT to a number with a fallback to 3000 if PORT is null/undefined
const PORT = Number(process.env.PORT ?? 3000);

// Catch synchronous uncaught exceptions that were not handled anywhere else in the application
// No try/catch handled this error
process.on('uncaughtException', (err: Error) => {
    logger.error('Uncaught Exception:', { message: err.message, stack: err.stack });
    process.exit(1);    // exit the application
});

// Catch unhandled Promise rejections (failed async operations outside Express routes)
// A promise that was rejected without a catch
process.on('unhandledRejection', (reason: unknown) => {
    logger.error('Unhandled Rejection:', { reason});
    process.exit(1);    // exit the application
});



// Connect to the database first and create SuperAdmin, then start the HTTP server and listen for incoming connections
async function startServer(): Promise<void> {
    validateEnv();
    await connectDB();
    await connectRedis();
    await seedSuperAdmin();

    app.listen(PORT, (error?: Error) => {
        // Express 5 passes startup errors here (such as EADDRINUSE if the port is already occupied)
        if (error) {
            logger.error('Failed to start server:', { message: error.message });
            throw error;
        }

        logger.info(`Book Coworking Space server is running at http://localhost:${PORT}`);
    });
}

startServer();
