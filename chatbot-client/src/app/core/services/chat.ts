import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { ChatRequest, ChatResponse } from '../models/chat-request.model';
import { ChatMessage, Message } from '../models/message.model';

@Injectable({ providedIn: 'root' })
export class ChatService {
  private readonly apiUrl = `${environment.apiBaseUrl}/chat`;

  // Reactive message store
  messages = signal<ChatMessage[]>([]);

  // System / developer message prepended to every request
  private readonly systemMessage: Message = {
    role: 'developer',
    content: 'You are a helpful AI assistant.'
  };

  constructor(private http: HttpClient) {}

  sendMessage(userContent: string): Observable<ChatResponse> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${environment.bearerToken}`
    });

    // Build context: system + all previous messages + new user message
    const history: Message[] = this.messages()
      .filter(m => !m.isLoading && m.mode === 'text')
      .map(m => ({ role: m.role, content: m.content }));

    const body: ChatRequest = {
      messages: [
        this.systemMessage,
        ...history,
        { role: 'user', content: userContent }
      ]
    };

    return this.http.post<ChatResponse>(this.apiUrl, body, { headers });
  }

  addMessage(msg: ChatMessage): void {
    this.messages.update(prev => [...prev, msg]);
  }

  updateLastMessage(partial: Partial<ChatMessage>): void {
    this.messages.update(prev => {
      const updated = [...prev];
      const last = { ...updated[updated.length - 1], ...partial };
      updated[updated.length - 1] = last;
      return updated;
    });
  }

  clearMessages(): void {
    this.messages.set([]);
  }
}
