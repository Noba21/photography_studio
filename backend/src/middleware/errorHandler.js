/**
 * Centralized error handler (4-arg middleware).
 * Must be registered last so all async errors propagate here.
 */
import jwt from 'jsonwebtoken';

export const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.message, err.stack);

  // JWT errors
  if (err instanceof jwt.JsonWebTokenError) {
    return res.status(401).json({ success: false, message: 'Invalid token.' });
  }
  if (err instanceof jwt.TokenExpiredError) {
    return res.status(401).json({ success: false, message: 'Token expired.' });
  }

  // Explicit status from controller (e.g. res.status(404).throw())
  if (err.statusCode) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message || 'Request failed',
    });
  }

  // MySQL errors
  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(400).json({ success: false, message: 'Duplicate value (e.g. email already exists).' });
  }
  if (err.code === 'ER_NO_REFERENCED_ROW_2' || err.code === 'ER_ROW_IS_REFERENCED_2') {
    return res.status(400).json({ success: false, message: 'Invalid reference (e.g. package_id not found).' });
  }

  // Default: 500
  const status = res.statusCode !== 200 ? res.statusCode : 500;
  res.status(status >= 400 ? status : 500).json({
    success: false,
    message: process.env.NODE_ENV === 'production' ? 'Internal server error.' : (err.message || 'Internal server error.'),
  });
};
