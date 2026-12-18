import bcrypt from 'bcrypt';
import { User } from '../models/userModel.js';
import { logger } from './logger.js';
import { SALT_ROUNDS } from '../config/appConfig.js';

// Ensure an initial superadmin account, with role 'Admin', exists at startup
export async function seedSuperAdmin(): Promise<void> {
    const username = process.env.SUPERADMIN_USERNAME;
    const password = process.env.SUPERADMIN_PASSWORD;

    if (!username || !password) {
        logger.warn('SUPERADMIN_USERNAME or SUPERADMIN_PASSWORD not set, skipping superadmin seed');
        return;
    }

    const existingAdmin = await User.findOne({ username: username.trim() });
    if (!existingAdmin) {
        // Hash the plain-text password with 10 salt rounds before saving to MongoDB
        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
        await User.create({
            username: username.trim(),
            password: hashedPassword,
            role: 'Admin',
        });
        logger.info(`Initial superadmin account created: ${username}`);
    }
}
