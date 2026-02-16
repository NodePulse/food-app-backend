import { Request, Response, NextFunction } from "express";
import { AppwriteError } from "../interfaces";
import { sendError } from "../utils/responseHandler";
import { HTTP_STATUS } from "../constants";

export const errorHandler = (
  err: AppwriteError | Error,
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  console.error("Error:", err);

  const appwriteError = err as AppwriteError;

  if (appwriteError.code) {
    sendError(res, err, appwriteError.code, appwriteError.type || "Error");
    return;
  }

  sendError(
    res,
    err.message || "Internal server error",
    HTTP_STATUS.INTERNAL_SERVER_ERROR,
  );
};

export default errorHandler;
