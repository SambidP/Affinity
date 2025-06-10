// src/app/dashboard/chat/chat-dialog.component.ts
import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ChatService } from '../../../../../shared/services/firebase/chat.service';
import { AuthService } from '../../../../../shared/services/auth/auth.service';
import { ChatMessage } from '../../../../../shared/models/chat-message.model';

@Component({
  selector: 'app-chat-dialog',
  templateUrl: './chatdialog.component.html',
  styleUrls: ['./chatdialog.component.scss'],
})
export class ChatDialogComponent implements OnInit {
  messages: ChatMessage[] = [];
  newMessage = '';
  currentUserId: string | null = null;
  avatar = '';
  private hostUrl = 'http://localhost:3000';

  constructor(
    public dialogRef: MatDialogRef<ChatDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private chatService: ChatService,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    this.currentUserId = this.auth.getUserId()?.toString() ?? null;
    this.avatar =
      this.data.photos && this.data.photos.length > 0
        ? `${this.hostUrl}${this.data.photos[0]}`
        : 'assets/images/default-profile.png';
    if (this.currentUserId) {
      this.chatService
        .getMessages(this.currentUserId, this.data.id.toString())
        .subscribe((msgs) => {
          this.messages = msgs.sort((a, b) => a.timestamp - b.timestamp);
        });
    }
  }

  send(): void {
    if (!this.currentUserId || !this.newMessage.trim()) {
      return;
    }

    const msg: ChatMessage = {
      senderId: this.currentUserId,
      receiverId: this.data.id.toString(),
      chatId: [this.currentUserId, this.data.id.toString()].sort().join('_'),
      message: this.newMessage,
      timestamp: Date.now(),
    };

    // Optimistically add the message so it appears immediately
    this.messages.push(msg);
    this.chatService.sendMessage(msg);

    this.newMessage = '';
  }

  close() {
    this.dialogRef.close();
  }
}
