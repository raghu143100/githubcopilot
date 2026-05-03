import { AddressInfo } from 'net';
import { app } from './app';

const desiredPort = process.env.BACKEND_PORT ? Number(process.env.BACKEND_PORT) : 0;

const startServer = (port: number) => {
  const listener = app.listen(port, () => {
    const activePort = (listener.address() as AddressInfo).port;
    console.log(`Backend listening on http://localhost:${activePort}`);
  });

  listener.on('error', (error: NodeJS.ErrnoException) => {
    if (error.code === 'EADDRINUSE') {
      console.warn(`Port ${port} is in use. Selecting a free port...`);
      const fallback = app.listen(0, () => {
        const activePort = (fallback.address() as AddressInfo).port;
        console.log(`Backend listening on http://localhost:${activePort}`);
      });

      fallback.on('error', (fallbackError) => {
        console.error('Failed to start backend on a fallback port:', fallbackError);
        process.exit(1);
      });
    } else {
      console.error('Failed to start backend:', error);
      process.exit(1);
    }
  });
};

startServer(desiredPort);
