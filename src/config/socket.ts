import type { Server as HttpServer } from 'node:http';
import { Server } from 'socket.io';
import type { ClientToServerEvents, ServerToClientEvents } from '../types/socketEvents.js';
import { logger } from '../utils/logger.js';

//----- TypeScript Type Alias -----
// 'export type' creates a reusable shorthand name for the typed Socket.IO server.
// The angle brackets <IncomingEvents, OutgoingEvents> tell Socket.IO which events it can receive and emit.
export type TypedSocketServer = Server<ClientToServerEvents, ServerToClientEvents>;

// Holds the single active Socket.IO server instance in memory (starts as null before initSocket runs)
let io: TypedSocketServer | null = null;

//-----
// Initialize Socket.IO on top of Node's raw HTTP server (called once in server.ts)
export function initSocket(httpServer: HttpServer): TypedSocketServer {
    // Attach Socket.IO to the HTTP server so both REST and WebSockets share the same port
    io = new Server<ClientToServerEvents, ServerToClientEvents>(httpServer);

    // 'connection' fires automatically every time a browser tab or Postman client connects
    io.on('connection', (socket) => {
        // Each connected client gets its own 'socket' object with a unique socket.id
        logger.info(`Socket client connected: ${socket.id}`);

        // 'disconnect' fires when the client closes the tab or loses connection
        socket.on('disconnect', () => {
            logger.info(`Socket client disconnected: ${socket.id}`);
        });
    });

    return io;
}

//-----
// Retrieve the active Socket.IO instance inside controllers (e.g. bookingController.ts)
// Why a helper function?
// - Avoids circular imports between server.ts and controllers
// - TypeScript narrows the return type from 'TypedSocketServer | null' to 'TypedSocketServer'
export function getIO(): TypedSocketServer {
    if (!io) {
        throw new Error('Socket.IO has not been initialized yet');
    }
    return io;
}
