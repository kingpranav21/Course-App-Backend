const jwt = require('jsonwebtoken');
require('dotenv').config();
// const { JWT_ADMIN_SECRET } = require('../config');

const adminAuth = (req, res, next) => {
    const token = req.headers.authorization;
    const decodedData = jwt.verify(token, process.env.JWT_ADMIN_SECRET);

    if (decodedData) {
        req.userId = decodedData.id;
        next();
    } else {
        res.status(403).json({
            message: "User doesn't exist"
        })
    }
}

module.exports = {
    adminAuthMiddleware : adminAuth
}