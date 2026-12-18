import winston from 'winston';

const { combine, timestamp, printf } = winston.format;

// Custom readable format: starts every log line with the UTC timestamp so columns align cleanly
const readableFormat = printf(({ timestamp, level, message, ...meta }) => {
    const extra = Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : '';
    return `${timestamp} [${level.toUpperCase()}]: ${message}${extra}`;
});

// Create a centralized Winston logger instance for system monitoring and debugging
export const logger = winston.createLogger({
    level: 'info',
    format: combine(timestamp(), readableFormat),
    transports: [
        // Store only error-level logs in a separate file for quick troubleshooting
        new winston.transports.File({ filename: 'logs/error.log', level: 'error', maxsize: 5242880, maxFiles: 3 }),
        // Store all logs (info, warn, error) in a combined log file
        new winston.transports.File({ filename: 'logs/combined.log', maxsize: 5242880, maxFiles: 3 }),
        // Always log to the console so logs are visible both locally and in cloud platforms like Render
        new winston.transports.Console(),
    ],
});

