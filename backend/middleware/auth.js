import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const authMiddleware = async (req, res, next) => {
  const { token } = req.headers;

  if (!token) {
    return res.json({ success: false, message: "Not authorized. Login again." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // Attach userId to body so controllers can use it
    req.body.userId = decoded.id;
    next();
  } catch (err) {
    return res.json({ success: false, message: "Invalid or expired token." });
  }
};

export default authMiddleware;