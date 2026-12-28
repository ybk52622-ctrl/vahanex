import jwt from 'jsonwebtoken';

export function requireAuth(request, response, next) {
  const header = request.headers.authorization;

  if (!header?.startsWith('Bearer ')) {
    return response.status(401).json({ message: 'Authentication required' });
  }

  try {
    const token = header.slice(7);
    request.admin = jwt.verify(token, process.env.JWT_SECRET);
    return next();
  } catch {
    return response.status(401).json({ message: 'Invalid or expired token' });
  }
}
