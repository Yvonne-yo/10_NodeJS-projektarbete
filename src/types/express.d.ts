import type { Role } from '../config/roles.js';

// Defines the exact structure of the user payload stored inside the signed JWT token
export interface TokenUser {
    id: string;
    username: string;
    role: Role;

}

// Extend Express's built-in Request interface globally
// TypeScript Declaration Merging:
// Express's built-in Request object does not include a 'user' property by default.
// Declaring it globally inside the Express namespace makes it possible to safely
// attach req.user in authMiddleware and read req.user.id / req.user.role in controllers.
declare global {
    namespace Express {
        interface Request {
            user?: TokenUser;
        }
    }
}
