import mongoose from 'mongoose';
import { logger } from '../utils/logger.js';

// Connect to MongoDB using the URI provided in environment variables in .env
export async function connectDB(): Promise<void> {
    const mongoUri = process.env.MONGO_URI;

    // Fail fast with a clear error message if the connection string is missing
    if (!mongoUri) {
        logger.error('MONGO_URI is missing in environment variables');
        process.exit(1);    // exit the application 
    }

    try {
        await mongoose.connect(mongoUri);
        logger.info('Connected to MongoDB successfully');
    } catch(error) {
        logger.error('Failed to connect to MongoDB:', { error });
        process.exit(1);    // exit the application 
    }
}
