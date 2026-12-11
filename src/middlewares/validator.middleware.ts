import { NextFunction, Request, Response } from "express";
import z from "zod";
import CustomError from "../utils/customError.util.js";

export const validator = (schema: z.ZodObject) => {
  return (req: Request, _: Response, next: NextFunction) => {
    const result = schema.safeParse({
      body: req.body,
      query: req.query,
      params: req.params,
    });

    if (!result.success) {
      const errors = result.error.issues.map(({ message, path }) => {
        return {
          message,
          path: path.join("."),
        };
      });
      next(new CustomError(errors[0].message, 400, errors));
    } else {
      req.body = result.data.body;
      req.params = result.data.params as any;
      next();
    }
  };
};
