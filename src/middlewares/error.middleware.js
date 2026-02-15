// Общий класс ошибки приложения для контроля HTTP-кодов.
class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
  }
}

// Централизованный обработчик ошибок.
function errorMiddleware(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  res.status(statusCode).json({
    error: message
  });
}

module.exports = {
  AppError,
  errorMiddleware
};
