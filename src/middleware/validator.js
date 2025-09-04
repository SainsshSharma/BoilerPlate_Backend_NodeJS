// validateData.js
import { ZodError } from "zod";
import ApiError from "../../Utils/ApiError.js";

export function validate(schema) {
  return (req, res, next) => {
    try {
      const parsed = schema.parse(req.body); // or safeParse
      req.body = parsed;
      next();
    } catch (error) {
      return next(new ApiError(400, "Bad Request", JSON.parse(error)));
    }
  };
}
