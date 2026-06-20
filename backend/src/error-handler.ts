import {NextFunction, Request, Response} from "express";
import {ArgumentError} from "./error/argument-error";
import {ItemNotFoundError} from "./error/item-not-found-error";

/**
 * Global Express error-handling middleware.
 * Catches errors forwarded by next(e) and returns an appropriate HTTP response.
 */
export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction,
) => {
  // Handle invalid argument errors — typically caused by bad request input
  if (err instanceof ArgumentError) {
    console.warn(`[ArgumentError] ${req.method} ${req.path} - ${err.message}`, {
      argName: err.argName,
      argValue: err.argValue,
    });
    return res
      .status(400)
      .json({error: "Invalid argument", message: err.message});
  }

  // Handle not-found errors — the requested resource does not exist
  if (err instanceof ItemNotFoundError) {
    console.warn(
      `[ItemNotFoundError] ${req.method} ${req.path} - ${err.message}`,
    );
    return res.status(404).json({error: "Not found", message: err.message});
  }

  // All other errors are unexpected — log the full stack trace and return 500
  console.error(`[UnknownError] ${req.method} ${req.path}`, err.stack);
  res.status(500).json({
    error: "unknown error occur",
    message: "Something went wrong, contact administration",
  });
};
