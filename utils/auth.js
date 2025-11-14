import crypto from 'crypto';

const validTokens = new Set();

export function generateToken() {
    const token = crypto.randomBytes(32).toString('hex');
    validTokens.add(token);
    return token;
}

export function validateToken(token) {
    return validTokens.has(token);
}

export function isValidToken(req, res, next) {
    const token = req.cookies.adminToken;

    if (validTokens.has(token)) {
        return next();
    }

    res.status(401).json({ error: 'Unauthorized: Invalid token' });
}