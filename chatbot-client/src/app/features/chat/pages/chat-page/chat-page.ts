import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatWindowComponent } from '../../components/chat-window/chat-window';
import { ModeSelectorComponent } from '../../components/mode-selector/mode-selector';
import { ChatService } from '../../../../core/services/chat';
import { ImageService } from '../../../../core/services/image';
import { ChatMessage, ChatMode } from '../../../../core/models/message.model';

@Component({
  selector: 'app-chat-page',
  standalone: true,
  imports: [CommonModule, FormsModule, ChatWindowComponent, ModeSelectorComponent],
  templateUrl: './chat-page.html',
  styleUrls: ['./chat-page.css']
})
export class ChatPageComponent {
  activeMode = signal<ChatMode>('text');
  isTyping   = signal(false);
  inputText  = '';

  constructor(
    public chatService: ChatService,
    private imageService: ImageService
  ) {}

  get messages(): ChatMessage[] {
    return this.chatService.messages();
  }

  setMode(mode: ChatMode): void {
    this.activeMode.set(mode);
  }

  handleKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.send();
    }
  }

  send(): void {
    const content = this.inputText.trim();
    if (!content || this.isTyping()) return;

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      timestamp: new Date(),
      mode: this.activeMode()
    };

    this.chatService.addMessage(userMsg);
    this.inputText = '';
    this.isTyping.set(true);

    if (this.activeMode() === 'text') {
      this.sendTextMessage(content);
    } else {
      this.sendImageMessage(content);
    }
  }

  private sendTextMessage(content: string): void {
    this.chatService.sendMessage(content).subscribe({
      next: (res) => {
        const aiMsg: ChatMessage = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: res.content,
          timestamp: new Date(),
          mode: 'text'
        };
        this.chatService.addMessage(aiMsg);
        this.isTyping.set(false);
      },
      error: (err) => {
        console.error(err);
        this.chatService.addMessage({
          id: crypto.randomUUID(),
          role: 'assistant',
          content: '⚠️ Something went wrong. Please try again.',
          timestamp: new Date(),
          mode: 'text'
        });
        this.isTyping.set(false);
      }
    });
  }

  private sendImageMessage(prompt: string): void {
  this.imageService.generateImage(prompt).subscribe({
    next: (res) => {
      this.chatService.addMessage({
        id: crypto.randomUUID(),
        role: 'assistant',
        content: prompt,
        imageUrl: res.dataUrl,
        timestamp: new Date(),
        mode: 'image'
      });
      this.isTyping.set(false);
    },
    error: (err) => {
      console.error('Image generation failed:', err);
      this.chatService.addMessage({
        id: crypto.randomUUID(),
        role: 'assistant',
        content: '⚠️ Image generation failed. Please try again.',
        timestamp: new Date(),
        mode: 'image'
      });
      this.isTyping.set(false);
    }
  });
}

  clearChat(): void {
    this.chatService.clearMessages();
  }
}
