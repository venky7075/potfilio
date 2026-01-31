const jwt = require('jsonwebtoken');
const secretKey = 'your_jwt_secret_key'; // In production, store in .env

function authenticateJWT(req, res, next) {
  const token = req.cookies?.token || req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).send("Access Denied: No Token Provided");

  try {
    const decoded = jwt.verify(token, secretKey);
    req.user = decoded; // attach user info to req
    next();
  } catch (err) {
    return res.status(403).send("Invalid Token");
  }
}

module.exports = { authenticateJWT, secretKey };
