// src/app/dashboard/chat/chat-dialog.component.ts
import { Component, Inject, OnInit, OnDestroy } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Subscription } from 'rxjs';
import { ChatMessage } from '../../../../../shared/models/chat-message.model';
import { ChatService } from '../../../../../shared/services/firebase/chat.service';
import { AuthService } from '../../../../../shared/services/auth/auth.service';

@Component({
  selector: 'app-chat-dialog',
  templateUrl: './chatdialog.component.html',
  styleUrls: ['./chatdialog.component.scss'],
})
export class ChatDialogComponent implements OnInit, OnDestroy {
  messages: ChatMessage[] = [];
  newMessage = '';
  currentUserId: string | null = null;
  avatar = '';
  private hostUrl = 'http://localhost:3000';
  private sub?: Subscription;

  constructor(
    public dialogRef: MatDialogRef<ChatDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private chatService: ChatService,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    this.currentUserId = this.auth.getUserId()?.toString() ?? null;
    this.avatar =
      this.data.photos && this.data.photos.length
        ? `${this.hostUrl}${this.data.photos[0]}`
        : 'assets/images/default-profile.png';

    if (this.currentUserId) {
      this.sub = this.chatService
        .getMessages(this.currentUserId, this.data.id.toString())
        .subscribe((msgs) => {
          this.messages = msgs;
        });
    }
  }

  send(): void {
    if (!this.currentUserId || !this.newMessage.trim()) {
      return;
    }

    const msg: Partial<ChatMessage> = {
      senderId: this.currentUserId,
      receiverId: this.data.id.toString(),
      message: this.newMessage.trim(),
      timestamp: Date.now(),
    };

    this.messages.push(msg as ChatMessage);

    this.chatService.sendMessage(msg as ChatMessage);

    this.newMessage = '';
  }

  close() {
    this.dialogRef.close();
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
}
