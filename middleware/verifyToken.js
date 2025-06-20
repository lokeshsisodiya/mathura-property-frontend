// middleware/verifyToken.js

const jwt = require('jsonwebtoken');
const SECRET_KEY = 'MY_SECRET_KEY'; // same as in login

module.exports = function verifyToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  console.log("🔐 Incoming token header:", authHeader);

  // Check if header is provided
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Token not provided' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded; // store decoded token data in request
    next(); // proceed to the route/controller
  } catch (err) {
    console.error("❌ Token verification failed:", err.message);
    return res.status(403).json({ message: 'Invalid or expired token' });
  }
};
