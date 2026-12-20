import http from 'node:http';
import { validateEnv } from './config/env.js';
import app from './app.js';
import { connectDB } from './config/db.js';
import { connectRedis } from './config/redis.js';
import { initSocket } from './config/socket.js';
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

    // Why http.createServer(app) instead of app.listen()?
    // app.listen() creates a hidden HTTP server internally that Socket.IO cannot reach.
    // By creating httpServer explicitly, both Express (REST API) and Socket.IO (WebSockets) share the exact same server and PORT.
    // Thinking of it as ONE shared house (httpServer) on the same address (localhost:PORT) with two doors:
    //   - Door 1 (Express 'app'): handles regular HTTP/REST requests (/login, /rooms, /bookings, index.html)
    //   - Door 2 (Socket.IO 'io'): hooks into the same server, handles /socket.io/..., and upgrades to WebSockets
    const httpServer = http.createServer(app);
    initSocket(httpServer);

    httpServer.listen(PORT, () => {
        logger.info(`Book Coworking Space server is running at http://localhost:${PORT}`);
    });
}

startServer();
