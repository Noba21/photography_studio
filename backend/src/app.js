/**
 * Express app: CORS, JSON, API routes, error handler (must be last).
 */
import express from 'express';
import cors from 'cors';
import routes from './routes/index.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
app.use(
  cors({
    origin: frontendUrl,
    credentials: true,
  })
);
app.use(express.json());

app.use('/api', routes);

// 404 for unknown routes (pass to error handler for consistent JSON)
app.use((req, res, next) => {
  const err = new Error('Not found.');
  err.statusCode = 404;
  next(err);
});

app.use(errorHandler);

export default app;
