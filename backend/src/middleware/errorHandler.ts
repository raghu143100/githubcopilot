import type { NextFunction, Request, Response } from 'express';
import type { MulterError } from 'multer';

export function errorHandler(err: Error | MulterError, _req: Request, res: Response, next: NextFunction) {
  if (res.headersSent) {
    return next(err);
  }

  if ((err as MulterError).code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({
      error: 'Image file too large. Maximum size is 8MB.',
    });
  }

  const status = (err as any).statusCode || 500;
  const message = err.message || 'Internal server error';

  console.error('[Backend error]', err);
  res.status(status).json({ error: message });
}
