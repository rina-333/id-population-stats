import dotenv from "dotenv";

dotenv.config();

export const config = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || "development",
  corsOrigin: process.env.CORS_ORIGIN || "http://localhost:5173",
  apiPrefix: "/api/v1",

  // Database config (for future use)
  database: {
    url: process.env.DATABASE_URL || "mongodb://localhost:27017/intprop",
    name: process.env.DB_NAME || "intprop",
  },

  // JWT config (for future authentication)
  jwt: {
    secret: process.env.JWT_SECRET || "your-secret-key-here",
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  },
};

export default config;
