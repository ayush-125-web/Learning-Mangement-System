import 'dotenv/config'
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is missing in environment variables");
}

export const generateToken = (user) => {
  
  return jwt.sign(
    {
      userId: user._id.toString(),
      role: user.user_role,
    },
    JWT_SECRET,
    {
      expiresIn: "1d",
    }
  );
};

// Verify JWT
export const verifyToken = (token) => {
  return jwt.verify(token, JWT_SECRET);
};
