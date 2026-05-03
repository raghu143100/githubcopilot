import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import epicsRouter from './routes/epics';
import { errorHandler } from './middleware/errorHandler';

const envPath = path.resolve(__dirname, '..', '.env.local');
dotenv.config({ path: envPath });

export const app = express();

app.set('trust proxy', 1);
app.use(morgan('tiny'));
app.use(cors());
app.use(express.json());

const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please wait a minute and try again.' },
});

app.use('/api', apiLimiter, epicsRouter);

app.get('/', (_req, res) => {
  res.send('GROQ Image-to-EPICs Converter backend is ready');
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use(errorHandler);
