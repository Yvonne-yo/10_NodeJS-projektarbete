import type { RequestHandler } from 'express';
import jwt from 'jsonwebtoken';
import { permissions, type Permission } from '../config/roles.js';
import type { TokenUser } from '../types/express.js';

// Middleware that verifies the JWT from the Authorization header ("Bearer <token>")
export const requireAuth: RequestHandler = (req, res, next) => {
    const header = req.get('Authorization') ?? '';
    const [scheme, token] = header.split(' ');
    
    // Reject requests that do not use the Bearer scheme or are missing the token string
    if (scheme !== 'Bearer' || !token) {
        res.status(401).json({ error: 'Authentication required (missing or invalid Bearer token)' });
        return;
    }
    
    
    try {
        // Verify signature and expiration, then unpack the token payload.
        // The '!' (non-null assertion) tells TypeScript that JWT_SECRET is guaranteed
        // to be a string (already validated at startup in env.ts) and not undefined.
        // Throws an error if the signature is invalid or the token has expired
        req.user = jwt.verify(token, process.env.JWT_SECRET!) as TokenUser;
        next();
    } catch {
        res.status(401).json({ error: 'Invalid or expired token'});
    }

}

// RBAC middleware that checks if the authenicated user's role has the required permission
export function authorize(permission: Permission): RequestHandler {
    return (req, res, next) => {
        if (!req.user) {
            res.status(401).json({ error: 'Authentication required'});
            return;
        }

        const allowedPermissions = permissions[req.user.role] ?? [];
        if (!allowedPermissions.includes(permission)) {
            res.status(403).json({ error: 'Forbidden: insufficient permissions' });
            return;
        }
        next();
    }
}
