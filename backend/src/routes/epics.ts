import express from 'express';
import multer from 'multer';
import { createEpicsFromImage } from '../services/groqService';
import { getSession, storeSession } from '../services/sessionService';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 8 * 1024 * 1024,
  },
  fileFilter: (_req, file, cb) => {
    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.mimetype)) {
      return cb(new Error('Unsupported image format. Supported formats: PNG, JPEG, GIF, WEBP.'));
    }
    cb(null, true);
  },
});

const router = express.Router();

router.post('/generate-epics', upload.single('image'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Image file is required.' });
    }

    const result = await createEpicsFromImage(req.file.buffer, req.file.mimetype);
    const sessionId = storeSession(result);

    return res.json({ sessionId, ...result });
  } catch (error) {
    next(error);
  }
});

router.get('/sessions/:sessionId', (req, res) => {
  const { sessionId } = req.params;
  const session = getSession(sessionId);
  if (!session) {
    return res.status(404).json({ error: 'Session not found.' });
  }
  return res.json(session);
});

export default router;
