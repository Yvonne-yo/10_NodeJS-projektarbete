// Application-wide constants and security setting

// Number of bcrypt salt rounds used when hashing passwords
export const SALT_ROUNDS = 10;

// Default expiration time for signed JWT tokens
export const JWT_EXPIRES_IN = '2h';

// Minimum allowed character length for user passwords
export const MIN_PASSWORD_LENGTH = 6;
