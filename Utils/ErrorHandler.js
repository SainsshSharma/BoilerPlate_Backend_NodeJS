import ApiError from './ApiError.js';
import logger from './Logger.js';

export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err); // delegate if already started

  const isApiError = err instanceof ApiError;
  const status = isApiError ? err.statusCode : (err.status || err.statusCode || 500);

  logger.error(err)
  
  res.status(status).json({
    success: false,
    message: isApiError
      ? err.message
      : err.message || 'Internal Server Error', // <- Show DB error message here
    errors: isApiError ? err.errors : undefined,
  });
}