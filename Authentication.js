const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {

    try {
        // FIX: req.header → req.headers
        const authHeader = req.headers.authorization;

        // FIX: startwith → startsWith
        if (!authHeader || !authHeader.startsWith("Bearer")) {
            return res.status(401).json({
                status: false,
                message: "No token Provided"
            });
        }

        const token = authHeader.split(" ")[1];

        const decode = jwt.verify(token, process.env.JWT_SECRET);

        // You need next() to continue
        next();

    } catch (error) {
        return res.status(401).json({
            status: false,
            message: "Invalid token"
        });
    }
};

export default authMiddleware;