import type { GenerateEpicsResponse } from '../types/api';

function normalizeApiBase(url: string): string {
  const trimmed = url.trim().replace(/\/+$/g, '');
  if (trimmed.endsWith('/api')) {
    return trimmed;
  }
  return `${trimmed}/api`;
}

export async function generateEpics(formData: FormData): Promise<GenerateEpicsResponse> {
  const rawApiUrl = import.meta.env.VITE_API_URL;
  const apiUrl = rawApiUrl ? normalizeApiBase(rawApiUrl) : '/api';
  const response = await fetch(`${apiUrl}/generate-epics`, {
    method: 'POST',
    body: formData
  });

  if (!response.ok) {
    const errorPayload = await response.json().catch(() => null);
    const message = errorPayload?.error || 'Failed to generate EPICs';
    throw new Error(message);
  }

  return response.json();
}
