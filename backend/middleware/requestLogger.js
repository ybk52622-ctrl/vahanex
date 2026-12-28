export function requestLogger(request, response, next) {
  const startTime = Date.now();

  response.on('finish', () => {
    const duration = Date.now() - startTime;
    console.log(
      `[${new Date().toISOString()}] ${request.method} ${request.originalUrl} ${response.statusCode} ${duration}ms`
    );
  });

  next();
}
