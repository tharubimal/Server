import { Request, Response, NextFunction, RequestHandler } from "express";

export const asyncHandler = (fn: RequestHandler) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            fn(req, res, next);
        } catch (error) {
            next(error);
        }
    };
};