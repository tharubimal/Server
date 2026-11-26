import { Request, Response, NextFunction } from "express";

export const errorHandler =(
    error: any,
    req: Request,
    res: Response,
    next: NextFunction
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
        stack: error?.stack ?? null,
    })
}