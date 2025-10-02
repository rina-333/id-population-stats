/**
 * Server Utama Aplikasi Dashboard Populasi Indonesia
 *
 * @description File server Express.js yang menjalankan API backend
 * dan melayani aplikasi frontend Vue.js untuk dashboard populasi Indonesia
 *
 * @author Rina
 * @version 1.0.0
 */

import express from "express";
import path from "path";
import { fileURLToPath } from "url";

// Import konfigurasi aplikasi
import config from "./src/config/index.js";
import {
  securityConfig, // Konfigurasi keamanan dengan Helmet
  corsConfig, // Konfigurasi CORS untuk frontend
  morganConfig, // Konfigurasi logging HTTP
} from "./src/config/middleware.js";

// Import route handlers
import apiRoutes from "./src/routes/index.js";

// Import middleware kustom
import {
  errorHandler, // Middleware penanganan error
  notFoundHandler, // Middleware untuk 404 responses
  requestLogger, // Logger kustom untuk request
  createRateLimiter, // Middleware rate limiting
} from "./src/middleware/index.js";

// Inisialisasi aplikasi Express
const app = express();

/**
 * Konfigurasi trust proxy untuk deployment
 * Diperlukan untuk rate limiting dan logging yang akurat
 */
app.set("trust proxy", 1);

// Security and CORS middleware
app.use(securityConfig);
app.use(corsConfig);

// Logging middleware
app.use(morganConfig);
app.use(requestLogger);

// Rate limiting
app.use(createRateLimiter(100, 15 * 60 * 1000)); // 100 requests per 15 minutes

// Body parsing middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// API routes
app.use(config.apiPrefix, apiRoutes);

// Serve static files from frontend dist
app.use(express.static(path.resolve("frontend", "dist")));

// Handle client-side routing (SPA) - catch all non-API routes
app.use((req, res, next) => {
  // Don't serve index.html for API routes
  if (req.path.startsWith(config.apiPrefix)) {
    return notFoundHandler(req, res);
  }

  res.sendFile(path.resolve("frontend", "dist", "index.html"));
});

// Error handling middleware
app.use(errorHandler);

app.listen(config.port, () => {
  console.log(
    `🚀 Indonesian Population API Server running on port ${config.port}`
  );
  console.log(
    `📱 API available at http://localhost:${config.port}${config.apiPrefix}`
  );
  console.log(`🌐 Frontend served at http://localhost:${config.port}`);
  console.log(`📊 Population data: 2010-2024`);
  console.log(`🔧 Environment: ${config.nodeEnv}`);
});
