import type { GenerateEpicsResponse } from '../types/index';

export interface SessionData {
  sessionId: string;
  createdAt: number;
  results: GenerateEpicsResponse;
}

const sessions = new Map<string, SessionData>();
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

export const storeSession = (results: GenerateEpicsResponse): string => {
  const sessionId = `session-${crypto.randomUUID()}`;
  sessions.set(sessionId, {
    sessionId,
    createdAt: Date.now(),
    results,
  });
  return sessionId;
};

export const getSession = (sessionId: string): SessionData | undefined => {
  return sessions.get(sessionId);
};
