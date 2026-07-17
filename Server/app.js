const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const path = require("path");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

// Load middleware
app.use(helmet({
  crossOriginResourcePolicy: false, // Allow loading images statically
}));

app.use(cors({
  origin: "http://localhost:5173", // Frontend URL
  credentials: true, // Allow sharing cookies
}));

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// Serve uploaded files statically
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Mount API routes
app.use("/api/auth", require("./routes/api/auth"));
app.use("/api/categories", require("./routes/api/categories"));
app.use("/api/articles", require("./routes/api/articles"));
app.use("/api/comments", require("./routes/api/comments"));
app.use("/api/contacts", require("./routes/api/contacts"));

// Healthcheck endpoint
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", timestamp: new Date() });
});

// Fallback 404 handler
app.use((req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
});

// Global error handler
app.use(errorMiddleware);

module.exports = app;
