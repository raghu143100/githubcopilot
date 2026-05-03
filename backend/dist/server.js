"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./app");
const desiredPort = process.env.BACKEND_PORT ? Number(process.env.BACKEND_PORT) : 0;
const startServer = (port) => {
    const listener = app_1.app.listen(port, () => {
        const activePort = listener.address().port;
        console.log(`Backend listening on http://localhost:${activePort}`);
    });
    listener.on('error', (error) => {
        if (error.code === 'EADDRINUSE') {
            console.warn(`Port ${port} is in use. Selecting a free port...`);
            const fallback = app_1.app.listen(0, () => {
                const activePort = fallback.address().port;
                console.log(`Backend listening on http://localhost:${activePort}`);
            });
            fallback.on('error', (fallbackError) => {
                console.error('Failed to start backend on a fallback port:', fallbackError);
                process.exit(1);
            });
        }
        else {
            console.error('Failed to start backend:', error);
            process.exit(1);
        }
    });
};
startServer(desiredPort);
