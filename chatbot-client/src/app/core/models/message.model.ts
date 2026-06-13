export type MessageRole = 'user' | 'assistant' | 'developer';
export type ChatMode = 'text' | 'image';

export interface Message {
  role: MessageRole;
  content: string;
}

export interface ChatMessage extends Message {
  id: string;
  timestamp: Date;
  mode: ChatMode;
  isLoading?: boolean;
  imageUrl?: string;       // used for image mode responses
}
