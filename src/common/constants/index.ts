export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const;

export const MESSAGES = {
  SUCCESS: "Operation successful",
  CREATED: "Resource created successfully",
  UPDATED: "Resource updated successfully",
  DELETED: "Resource deleted successfully",
  NOT_FOUND: "Resource not found",
  UNAUTHORIZED: "Unauthorized access",
  FORBIDDEN: "Forbidden",
  VALIDATION_ERROR: "Validation failed",
  INTERNAL_ERROR: "Internal server error",
  SERVICE_ERROR: "Service temporarily unavailable",
} as const;

export const APPWRITE_COLLECTIONS = {
  USERS: process.env.APPWRITE_COLLECTION_USERS || "users",
  FOODS: process.env.APPWRITE_COLLECTION_FOODS || "foods",
  ORDERS: process.env.APPWRITE_COLLECTION_ORDERS || "orders",
} as const;
