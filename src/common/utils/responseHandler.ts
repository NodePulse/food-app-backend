import { Response } from "express";
import { ApiResponse } from "../interfaces";
import { loggerMiddleware } from "../middleware";

export const sendSuccess = <T>(
  res: Response,
  data: T,
  message: string = "Success",
  statusCode: number = 200,
): Response => {
  const response: ApiResponse<T> = {
    success: true,
    message,
    data,
    statusCode,
    timestamp: new Date().toISOString(),
  };
  return res.status(statusCode).json(response);
};

export const sendError = (
  res: Response,
  error: string | Error,
  statusCode: number = 500,
  message?: string,
): Response => {
  const errorMessage = typeof error === "string" ? error : error.message;
  const response: ApiResponse = {
    success: false,
    error: errorMessage,
    message: message || errorMessage,
    statusCode,
    timestamp: new Date().toISOString(),
  };
  console.log(response);
  return res.status(statusCode).json(response);
};
