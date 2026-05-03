"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const multer_1 = __importDefault(require("multer"));
const groqService_1 = require("../services/groqService");
const sessionService_1 = require("../services/sessionService");
const upload = (0, multer_1.default)({
    storage: multer_1.default.memoryStorage(),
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
const router = express_1.default.Router();
router.post('/generate-epics', upload.single('image'), async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'Image file is required.' });
        }
        const result = await (0, groqService_1.createEpicsFromImage)(req.file.buffer, req.file.mimetype);
        const sessionId = (0, sessionService_1.storeSession)(result);
        return res.json({ sessionId, ...result });
    }
    catch (error) {
        next(error);
    }
});
router.get('/sessions/:sessionId', (req, res) => {
    const { sessionId } = req.params;
    const session = (0, sessionService_1.getSession)(sessionId);
    if (!session) {
        return res.status(404).json({ error: 'Session not found.' });
    }
    return res.json(session);
});
exports.default = router;
