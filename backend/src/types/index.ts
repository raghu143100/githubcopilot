export interface AcceptanceCriteria {
  id: string;
  text: string;
}

export interface UserStory {
  id: string;
  title: string;
  description: string;
  acceptanceCriteria: AcceptanceCriteria[];
}

export interface Epic {
  id: string;
  title: string;
  description: string;
  userStories: UserStory[];
}

export interface GenerateEpicsResponse {
  epics: Epic[];
}

export interface ApiErrorResponse {
  error: string;
}

export interface SessionData {
  sessionId: string;
  createdAt: number;
  results: GenerateEpicsResponse;
}
