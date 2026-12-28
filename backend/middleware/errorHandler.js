export function notFound(request, response) {
  response.status(404).json({
    message: `Route not found: ${request.method} ${request.originalUrl}`
  });
}

export function errorHandler(error, _request, response, _next) {
  const status = error.status || 500;

  if (status >= 500) {
    console.error(error);
  }

  response.status(status).json({
    message: status >= 500 ? 'Internal server error' : error.message
  });
}
