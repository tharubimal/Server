import { Request, Response, NextFunction } from "express";
import ENV_CONFIG from "../config/env.config.js";

export const errorHandler =(
    error: any,
    _: Request,
    res: Response,
    __: NextFunction
) =>{
    const statusCode = error?.statusCOde ?? 500;
    const status = error?.status?? "ERROR";
    const message = error?.message ?? "Internal server error";
    const success = error?.success ?? false;

    //* send error response 
    res.status(statusCode).json({
      message,
      status,
      data: null,
      success,
      details: error?.details ?? null,
      stack: ENV_CONFIG.NODE_ENV === "development" ? error?.stack : null,
    });
}