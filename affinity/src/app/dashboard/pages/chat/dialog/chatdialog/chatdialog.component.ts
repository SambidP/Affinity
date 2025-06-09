// src/app/dashboard/chat/chat-dialog.component.ts
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
// import { Message } from './chat.model'; // or wherever you keep your interface

@Component({
  selector: 'app-chat-dialog',
  template: `
    <div class="chat-dialog">
      <h3>{{ data.name }}</h3>
      <div class="chat-dialog__body">
        <!-- You can replace this with a full chat thread component -->
        <p>
          <strong>{{ data.name }}:</strong> {{ data.preview }}
        </p>
      </div>
      <div class="chat-dialog__footer">
        <textarea placeholder="Type your reply…"></textarea>
        <button mat-raised-button color="primary" (click)="close()">
          Send
        </button>
      </div>
    </div>
  `,
  styles: [
    `
      .chat-dialog {
        width: 300px;
        display: flex;
        flex-direction: column;
      }
      .chat-dialog__body {
        flex: 1;
        overflow-y: auto;
        margin: 1rem 0;
      }
      .chat-dialog__footer {
        display: flex;
        gap: 0.5rem;
      }
      textarea {
        flex: 1;
        resize: none;
        padding: 0.5rem;
      }
    `,
  ],
})
export class ChatDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<ChatDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any // <-- use `any` here
  ) {}

  close() {
    this.dialogRef.close();
  }
}
