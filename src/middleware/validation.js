import { AppError } from "../utils/AppError.js";

export function validateBody(schema) {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const fields = error.details.map(d => d.path.join(".")).join(", ");

      return next(
        new AppError(
          `Validación fallida en campos: ${fields}`,
          400,
          "VALIDATION_ERROR"
        )
      );
    }

    req.body = value;
    next();
  };
}
