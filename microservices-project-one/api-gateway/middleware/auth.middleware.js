const jwt = require('jsonwebtoken');
const config = require('../config');

const authMiddleware = (req, res, next) => {
     try {
        const token = req.headers.authorization;

        if(!token){
            res.status(401).json({ message: "No token provided"})
        }

        const actualToke = token.split(" ")[1];

        const decoded = jwt.verify(actualToke, config.JWT_SECRET);
        req.user = {
            userId: decoded.userId,
            email: decoded.email
        };
        console.log("✅ Auth middleware - User set:", req.user);
        next();
     } catch (error) {
        return res.status(401).json({
            message: "invalid token"
        })
     }
}

module.exports = authMiddleware;