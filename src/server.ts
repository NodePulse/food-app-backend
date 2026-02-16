import express, { Express, Request, Response, NextFunction } from "express";
import cors from "cors";
import "dotenv/config";

// Centralized routes
import usersRouter from "./routes/users";
import foodsRouter from "./routes/foods";

// Common middleware
import { errorHandler, loggerMiddleware } from "./common/middleware";

// Common types and constants
import { HTTP_STATUS, MESSAGES } from "./common/constants";
import { sendSuccess } from "./common/utils/responseHandler";

const app: Express = express();
const PORT: string | number = process.env.PORT || 5000;

// CORS Configuration
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// Body Parser Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request Logger
app.use(loggerMiddleware);

// Health check endpoint
app.get("/api/health", (req: Request, res: Response): void => {
  res.json({
    status: "Server is running",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development",
    uptime: process.uptime(),
  });
});

// API Root endpoint
app.get("/api", (req: Request, res: Response): void => {
  sendSuccess(
    res,
    {
      version: "1.0.0",
      description: "Food Delivery Application API",
      modules: {
        users: { prefix: "/api/users", status: "Available (register only)" },
        foods: { prefix: "/api/foods", status: "Available" },
        orders: { prefix: "/api/orders", status: "Router removed" },
      },
    },
    MESSAGES.SUCCESS,
    HTTP_STATUS.OK,
  );
});

// Router implementations removed - only health and api endpoints available

// Mount users router (only register endpoint)
app.use("/api/users", usersRouter);

// Mount foods router (create food items)
app.use("/api/foods", foodsRouter);

// 404 handler
app.use((req: Request, res: Response): void => {
  res.status(HTTP_STATUS.NOT_FOUND).json({
    success: false,
    error: MESSAGES.NOT_FOUND,
    path: req.path,
    method: req.method,
    statusCode: HTTP_STATUS.NOT_FOUND,
    timestamp: new Date().toISOString(),
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

app.listen(PORT, (): void => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || "development"}`);
  console.log(`📚 API Documentation available at http://localhost:${PORT}/api`);
  console.log(`💚 Health check at http://localhost:${PORT}/api/health`);
});
