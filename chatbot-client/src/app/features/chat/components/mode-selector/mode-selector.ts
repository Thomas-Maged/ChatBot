import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChatMode } from '../../../../core/models/message.model';

@Component({
  selector: 'app-mode-selector',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mode-selector.html',
  styleUrls: ['./mode-selector.css']
})
export class ModeSelectorComponent {
  @Input() activeMode: ChatMode = 'text';
  @Output() modeChange = new EventEmitter<ChatMode>();

  select(mode: ChatMode): void {
    this.modeChange.emit(mode);
  }
}
