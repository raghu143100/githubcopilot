"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
function errorHandler(err, _req, res, next) {
    if (res.headersSent) {
        return next(err);
    }
    if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(413).json({
            error: 'Image file too large. Maximum size is 8MB.',
        });
    }
    const status = err.statusCode || 500;
    const message = err.message || 'Internal server error';
    console.error('[Backend error]', err);
    res.status(status).json({ error: message });
}
