import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
    const cookieHeader = req.headers.cookie;

    if (!cookieHeader) {
        return res.json({ success: false, message: "Not authorised. Please login." });
    }

    // Extract token from cookie string
    const tokenMatch = cookieHeader.match(/token=([^;]+)/);
    const token = tokenMatch ? tokenMatch[1] : null;


    if (!token) {
        return res.json({ success: false, message: "Token missing. Please login." });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = { userId: decoded.id }; // Ensure req.user is initialized
        console.log("Authenticated user ID:", req.user.userId);
        next();
    } catch (error) {
        console.error("JWT verification failed:", error.message);
        res.json({ success: false, message: "Not authorised. Login again." });
    }
};

export default authMiddleware;