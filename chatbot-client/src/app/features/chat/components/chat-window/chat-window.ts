import {
  Component, Input, OnChanges, ViewChild,
  ElementRef, AfterViewChecked
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChatMessage } from '../../../../core/models/message.model';
import { MessageBubbleComponent } from '../message-bubble/message-bubble';
import { TypingIndicatorComponent } from '../typing-indicator/typing-indicator';

@Component({
  selector: 'app-chat-window',
  standalone: true,
  imports: [CommonModule, MessageBubbleComponent, TypingIndicatorComponent],
  templateUrl: './chat-window.html',
  styleUrls: ['./chat-window.css']
})
export class ChatWindowComponent implements AfterViewChecked {
  @Input() messages: ChatMessage[] = [];
  @Input() isTyping = false;

  @ViewChild('scrollContainer') private scrollContainer!: ElementRef;

  private shouldScroll = false;

  ngOnChanges(): void {
    this.shouldScroll = true;
  }

  ngAfterViewChecked(): void {
    if (this.shouldScroll) {
      this.scrollToBottom();
      this.shouldScroll = false;
    }
  }

  private scrollToBottom(): void {
    const el = this.scrollContainer?.nativeElement;
    if (el) el.scrollTop = el.scrollHeight;
  }

  trackById(_: number, msg: ChatMessage): string {
  return msg.id;
}
}

