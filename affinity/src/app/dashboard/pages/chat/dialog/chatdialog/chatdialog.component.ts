// src/app/dashboard/chat/chat-dialog.component.ts
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Subscription } from 'rxjs';

import { ChatService } from '../../../../../shared/services/firebase/chat.service';
import { AuthService } from '../../../../../shared/services/auth/auth.service';
import { AdminService } from '../../../../../shared/services/admin/admin.service';
import { ChatMessage } from '../../../../../shared/models/chat-message.model';

@Component({
  selector: 'app-chat-dialog',
  templateUrl: './chatdialog.component.html',
  styleUrls: ['./chatdialog.component.scss'],
})
export class ChatDialogComponent {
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
    private auth: AuthService,
    private adminService: AdminService
  ) {}

  ngOnInit(): void {
    // grab the logged-in user id
    this.currentUserId = this.auth.getUserId()?.toString() ?? null;

    // build the avatar URL
    this.avatar = this.data.photos?.length
      ? `${this.hostUrl}${this.data.photos[0]}`
      : 'assets/images/default-profile.png';

    // subscribe to the full chat stream
    if (this.currentUserId) {
      this.sub = this.chatService
        .getMessages(this.currentUserId, this.data.id.toString())
        .subscribe((msgs) => {
          this.messages = msgs; // already sorted ascending by timestamp
        });
    }
  }

  send(): void {
    if (!this.currentUserId || !this.newMessage.trim()) {
      return;
    }

    // build a partial msg; service will recompute chatId for us
    const msg: Partial<ChatMessage> = {
      senderId: this.currentUserId,
      receiverId: this.data.id.toString(),
      message: this.newMessage.trim(),
      timestamp: Date.now(),
    };

    // optimistic UI
    this.messages.push(msg as ChatMessage);

    // write to Firestore; our getMessages() listener will merge it back in
    this.chatService.sendMessage(msg as ChatMessage);

    this.newMessage = '';
  }

  close(): void {
    this.dialogRef.close();
  }

  flag(): void {
    this.adminService.flagUser(this.data.id).subscribe();
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}
