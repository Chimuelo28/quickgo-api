import { AppError } from "../utils/AppError.js";

// Middleware para rutas inexistentes
export function notFoundHandler(req, res, next) {
  next(
    new AppError(
      `Ruta no encontrada: ${req.method} ${req.originalUrl}`,
      404,
      "NOT_FOUND"
    )
  );
}

// Middleware global de errores
export function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  const code = err.code || "INTERNAL_ERROR";

  res.status(statusCode).json({
    data: null,
    meta: {
      requestId: res.locals.requestId,
    },
    errors: [
      {
        code,
        message: err.message || "Error interno del servidor",
      },
    ],
  });
}

function generateRequestId() {
  return Math.random().toString(16).slice(2);
}
