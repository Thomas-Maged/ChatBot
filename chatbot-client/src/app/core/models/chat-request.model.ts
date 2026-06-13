import { Message } from './message.model';

export interface ChatRequest {
  messages: Message[];
}

export interface ChatResponse {
  role: string;
  content: string;
  refusal: string | null;
  annotations: any[];
}

export interface ImageResponse {
  b64_json: string;
}
