import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../models/User.js";
dotenv.config();

const secret = process.env.JWT_SECRET || "secret";

export const generateToken = (user) => {
  return jwt.sign({
    id: user._id,
    role: user.role,
    username: user.username,
    email:user.email ,
  }, secret, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" });
};

export const protect = async (req, res, next) => {
  let token = null;
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  } else if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }
  if (!token) return res.status(401).json({ message: "Not authorized, token missing" });
  try {
    const decoded = jwt.verify(token, secret);
    const user = await User.findById(decoded.id).select("-passwordHash");
    if (!user) return res.status(401).json({ message: "User not found" });
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token invalid" });
  }
};

export const authorizeRoles = (...roles) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ message: "Not authenticated" });
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ message: "Forbidden for your role" });
  }
  next();
};
