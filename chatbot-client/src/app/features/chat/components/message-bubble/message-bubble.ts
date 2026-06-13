import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChatMessage } from '../../../../core/models/message.model';
import { marked } from 'marked';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-message-bubble',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './message-bubble.html',
  styleUrls: ['./message-bubble.css']
})
export class MessageBubbleComponent implements OnInit {
  @Input() message!: ChatMessage;

  parsedContent: SafeHtml = '';

  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit(): void {
    if (this.message.role === 'assistant' && this.message.mode === 'text') {
      const html = marked.parse(this.message.content) as string;
      this.parsedContent = this.sanitizer.bypassSecurityTrustHtml(html);
    }
  }

  get isUser(): boolean {
    return this.message.role === 'user';
  }

  get initials(): string {
    return this.isUser ? 'You' : 'AI';
  }
}
