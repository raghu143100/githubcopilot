"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
const epics_1 = __importDefault(require("./routes/epics"));
const errorHandler_1 = require("./middleware/errorHandler");
const envPath = path_1.default.resolve(__dirname, '..', '.env.local');
dotenv_1.default.config({ path: envPath });
exports.app = (0, express_1.default)();
exports.app.use((0, cors_1.default)());
exports.app.use(express_1.default.json());
exports.app.use('/api', epics_1.default);
exports.app.get('/', (_req, res) => {
    res.send('GROQ Image-to-EPICs Converter backend is ready');
});
exports.app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
});
exports.app.use(errorHandler_1.errorHandler);
