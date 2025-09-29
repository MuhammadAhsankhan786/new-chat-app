// 🔑 JWT package import kar rahe hain for verification
import jwt from "jsonwebtoken";

// 🛡️ Middleware to protect routes (sirf login user access karein)
export const protectRoute = (req, res, next) => {
  // ✅ Request ke headers me 'authorization' nikal rahe hain
  const authHeader = req.headers.authorization;

  // ❌ Agar header nahi mila ya "Bearer " se start nahi ho raha
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" }); // access denied
  }

  // 🔍 Token ko "Bearer token" format se split kar ke nikal rahe hain
  const token = authHeader.split(" ")[1]; // ["Bearer", "token"]

  try {
    // 🔐 JWT verify karke user ID nikal rahe hain
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ User ID ko request object me store kar rahe hain (future access ke liye)
    req.user = decoded.userId;

    // ✅ Aage ke controller ko access allow
    next();
  } catch (err) {
    // ❌ Agar token invalid ho to error response
    return res.status(401).json({ message: "Invalid token" });
  }
};
