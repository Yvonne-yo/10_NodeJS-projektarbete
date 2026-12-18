import type { RequestHandler } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/userModel.js';
import type { TokenUser } from '../types/express.js';
import { SALT_ROUNDS, JWT_EXPIRES_IN, MIN_PASSWORD_LENGTH } from '../config/appConfig.js';

//----- 
// POST /register - Register a new user account (always assigned role 'User' for security)
export const registerUser: RequestHandler = async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password || typeof username !== 'string' || typeof password !== 'string') {
        res.status(400).json({ error: 'Username and password are required'});
        return;
    }

    if (password.length < MIN_PASSWORD_LENGTH) {
        res.status(400).json({ error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters long `});
        return;
    }

    // Check if the username is already taken in MongoDB
    const existingUser = await User.findOne({ username: username.trim() });
    if (existingUser) {
        res.status(409).json({ error: 'Username is already taken' });
        return;
    }

    // Hash the plain-text password before storing it in the database
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const newUser = await User.create({
        username: username.trim(),
        password: hashedPassword,
        role: 'User',
    });

    res.status(201).json({
        message: 'User registered successfully',
        user: {
            id: newUser._id,
            username: newUser.username,
            role: newUser.role,
        },
    });
};

//-----
// POST /login - Authenticate user credentials and issue a signed JWT token
export const loginUser: RequestHandler = async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password || typeof username !== 'string' || typeof password !== 'string') {
        res.status(400).json({ error: 'Username and password are required' });
        return;
    }

    const user = await User.findOne({ username: username.trim() });
    if (!user) {
        res.status(401).json({ error: 'Invalid username or password' });
        return;
    }

    // Compare the incoming plain-text password against the stored bcrypt hash in user.password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        res.status(401).json({ error: 'Invalid username or password'});
        return;
    }

    // Build the JWT payload matching TokenUser
    const payload: TokenUser = {
        id: user._id.toString(),
        username: user.username,
        role: user.role,
    };

    // Sign the JWT token with the expiration time
    const token = jwt.sign(payload, process.env.JWT_SECRET!, { expiresIn: JWT_EXPIRES_IN});

    res.status(200).json({
        message: 'Login successful',
        token,
        user: payload,
    });
}

