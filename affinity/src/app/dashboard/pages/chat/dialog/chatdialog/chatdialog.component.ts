// src/app/dashboard/chat/chat-dialog.component.ts
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Subscription } from 'rxjs';

import { ChatService } from '../../../../../shared/services/firebase/chat.service';
import { AuthService } from '../../../../../shared/services/auth/auth.service';
import { AdminService } from '../../../../../shared/services/admin/admin.service';
import { ChatMessage } from '../../../../../shared/models/chat-message.model';
import { UserService } from '../../../../../shared/services/user/user.service';

@Component({
  selector: 'app-chat-dialog',
  templateUrl: './chatdialog.component.html',
  styleUrls: ['./chatdialog.component.scss'],
})
export class ChatDialogComponent {
  messages: ChatMessage[] = [];
  newMessage = '';
  isTyping = false;
  private typingTimeout?: ReturnType<typeof setTimeout>;
  currentUserId: string | null = null;
  receiverAvatar = '';
  currentUserAvatar = '';
  private hostUrl = 'http://localhost:3000';
  private sub?: Subscription;

  constructor(
    public dialogRef: MatDialogRef<ChatDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private chatService: ChatService,
    private auth: AuthService,
    private adminService: AdminService,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    const id = this.auth.getUserId();
    this.currentUserId = id?.toString() ?? null;

    // Fetch current user's avatar
    if (id !== null) {
      this.userService.getUserById(id).subscribe((user) => {
        this.currentUserAvatar = user.photos?.length
          ? user.photos[0]
          : 'assets/images/default-profile.png';
      });
    }

    // Set receiver's avatar
    this.receiverAvatar = this.data.photos?.length
      ? `${this.hostUrl}${this.data.photos[0]}`
      : 'assets/images/default-profile.png';

    // Subscribe to chat stream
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

  onTyping(): void {
    this.isTyping = true;
    clearTimeout(this.typingTimeout);
    this.typingTimeout = setTimeout(() => {
      this.isTyping = false;
    }, 1000);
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
