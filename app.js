// server/index.js (ESM)
import cors from "cors";
import express from "express";
import morgan from "morgan";
import { errorHandler } from "./Utils/ErrorHandler.js";
import logger from "./Utils/Logger.js";
import router from "./src/router/index.js";
import { rateLimit } from 'express-rate-limit'

// -----------------------------
// CORS configuration
// CORS_ORIGINS: comma-separated list of origins (protocol+host+port)
// Example: CORS_ORIGINS=https://app.example.com,https://admin.example.com,http://localhost:3000
// ALLOW_NON_BROWSER_TOOL=true to allow curl/Postman (no Origin header)
// -----------------------------

const allowedOrigins = (process.env.CORS_ORIGINS || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

const allowNonBrowser = /^(1|true|yes)$/i.test(
  process.env.ALLOW_NON_BROWSER_TOOL || ""
);

// If using cookies/auth across origins, keep credentials: true and do NOT use '*'
const corsOptions = {
  origin(origin, callback) {
    if (!origin) return callback(null, allowNonBrowser);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Not allowed by CORS"));
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  exposedHeaders: ["Content-Length", "X-Request-Id"],
  credentials: true,
  maxAge: 86400,
  optionsSuccessStatus: 204,
};

const limiter = rateLimit({
	windowMs: 15 * 60 * 1000, 
	limit: 100,
	standardHeaders: 'draft-8', 
	legacyHeaders: false, 
	ipv6Subnet: 56, 
})

logger.info("CORS INITIALISED");

// -----------------------------
// App
// -----------------------------
const app = express();
app.use(cors(corsOptions));
app.use(morgan("combined"));
app.use(express.json());

app.use(limiter)



logger.info("INITIAL SETUP DONE");

// API routes
app.use("/api/v1", router);


app.use(errorHandler);

// -----------------------------
// Server
// Ensure demo.env sets PORT=5000, or set via script: APP_ENV=demo PORT=5000
// -----------------------------
const DEFAULT_URL = "http://localhost:";
const URL = process.env.URL || DEFAULT_URL;
const PORT = Number(process.env.PORT || 8080);

function connectServer() {
  app.listen(PORT, () => {
    logger.info(`server is running on ${URL}${PORT}`);
  });
}

export default connectServer;
