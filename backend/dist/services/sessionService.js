"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSession = exports.storeSession = void 0;
const sessions = new Map();
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;
const cleanupOldSessions = () => {
    const cutoff = Date.now() - SESSION_TTL_MS;
    for (const [sessionId, session] of sessions.entries()) {
        if (session.createdAt < cutoff) {
            sessions.delete(sessionId);
        }
    }
};
setInterval(cleanupOldSessions, 60 * 60 * 1000).unref();
const storeSession = (results) => {
    const sessionId = `session-${crypto.randomUUID()}`;
    sessions.set(sessionId, {
        sessionId,
        createdAt: Date.now(),
        results,
    });
    return sessionId;
};
exports.storeSession = storeSession;
const getSession = (sessionId) => {
    return sessions.get(sessionId);
};
exports.getSession = getSession;
