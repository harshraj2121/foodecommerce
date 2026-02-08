// verifyToken.js (middleware)
import jwt from "jsonwebtoken";

export const verifyToken = (req, res) => {
  const token = req.cookies.token; // cookie-parser ka use kiya hai
  if (!token) return res.json({ success: false });

  jwt.verify(token, process.env.JWT_KEY, (err, decoded) => {
    if (err) return res.json({ success: false });
    res.json({ success: true, userId: decoded.id });
  });
};