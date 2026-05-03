import Groq from 'groq-sdk';
import type { GenerateEpicsResponse } from '../types/index';

const model = process.env.GROQ_MODEL || 'meta-llama/llama-4-scout-17b-16e-instruct';

const createClient = (): Groq => {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error('GROQ_API_KEY is required to call the GROQ Vision API. Add it to backend/.env.local.');
  }
  return new Groq({ apiKey, timeout: 120_000 });
};

const systemPrompt = `You are a product requirements generator. Analyze the uploaded wireframe or flow diagram image and output valid JSON only.

The response must match this schema exactly:
{
  "epics": [
    {
      "id": "EPIC-001",
      "title": "<short epic title>",
      "description": "<epic description>",
      "userStories": [
        {
          "id": "US-001",
          "title": "<short story title>",
          "description": "As a <role>, I want <feature> so that <benefit>.",
          "acceptanceCriteria": [
            { "id": "AC-001.1", "text": "<criteria>" }
          ]
        }
      ]
    }
  ]
}`;

const userPrompt = `Please analyze the attached image and return only valid JSON, using the schema shown above. Do not include any markdown fences, annotations, or extra text.`;

function stripMarkdownFences(text: string): string {
  let json = text.trim();
  if (json.startsWith('```')) {
    json = json.replace(/^```(?:json)?\s*/i, '');
    json = json.replace(/\s*```$/, '');
  }
  return json.trim();
}

function parseJsonResponse(text: string): GenerateEpicsResponse {
  const cleaned = stripMarkdownFences(text);
  try {
    const parsed = JSON.parse(cleaned);
    if (!isGenerateEpicsResponse(parsed)) {
      throw new Error('GROQ response did not match the expected EPICs schema.');
    }
    return parsed;
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown parse error';
    throw new Error(`Failed to parse GROQ response as JSON: ${message}. Raw response: ${cleaned}`);
  }
}

function isGenerateEpicsResponse(value: unknown): value is GenerateEpicsResponse {
  if (typeof value !== 'object' || value === null) return false;
  if (!Array.isArray((value as any).epics)) return false;
  return (value as any).epics.every(isEpic);
}

function isEpic(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) return false;
  const epic = value as any;
  return (
    typeof epic.id === 'string' &&
    typeof epic.title === 'string' &&
    typeof epic.description === 'string' &&
    Array.isArray(epic.userStories) &&
    epic.userStories.every(isUserStory)
  );
}

function isUserStory(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) return false;
  const story = value as any;
  return (
    typeof story.id === 'string' &&
    typeof story.title === 'string' &&
    typeof story.description === 'string' &&
    Array.isArray(story.acceptanceCriteria) &&
    story.acceptanceCriteria.every(isAcceptanceCriteria)
  );
}

function isAcceptanceCriteria(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) return false;
  const ac = value as any;
  return typeof ac.id === 'string' && typeof ac.text === 'string';
}

function bufferToBase64(imageBuffer: Buffer): string {
  return imageBuffer.toString('base64');
}

export async function createEpicsFromImage(imageBuffer: Buffer, mimeType: string): Promise<GenerateEpicsResponse> {
  const base64Image = bufferToBase64(imageBuffer);
  const client = createClient();

  const response = await client.chat.completions.create({
    model,
    messages: [
      { role: 'system', content: systemPrompt },
      {
        role: 'user',
        content: [
          { type: 'text', text: userPrompt },
          {
            type: 'image_url',
            image_url: {
              url: `data:${mimeType};base64,${base64Image}`,
              detail: 'high',
            },
          },
        ],
      },
    ],
    response_format: { type: 'json_object' },
    max_completion_tokens: 1200,
  });

  const choice = response.choices?.[0];
  const message = choice?.message?.content;
  if (!message) {
    throw new Error('GROQ did not return a valid completion message.');
  }

  return parseJsonResponse(message);
}
