import winston from 'winston';

const { combine, timestamp, json, simple } = winston.format;

// Create a centralized Winston logger instance for system monitoring and debugging.
// Uses ISO-8601 timestamps (UTC) and structured JSON format for log files.
export const logger = winston.createLogger({
    level: 'info',
    format: combine(timestamp(), json()),
    transports: [
        // Store only error-level logs in a separate file for quick troubleshooting
        new winston.transports.File({ filename: 'logs/error.log', level: 'error'}),
        // Store all logs (info, warn, error) in a combined log file
        new winston.transports.File({ filename: 'logs/combined.log'}),
        // Always log to the console so logs are visible both locally and in cloud platforms like Render
        new winston.transports.Console({ format: simple() }),
    ],    
});

