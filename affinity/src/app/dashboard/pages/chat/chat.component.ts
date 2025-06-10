// src/app/dashboard/chat/chat.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Subscription } from 'rxjs';
import { take } from 'rxjs/operators';
import { User } from '../../../shared/models/user.model';
import { UserService } from '../../../shared/services/user/user.service';
import { AuthService } from '../../../shared/services/auth/auth.service';
import { ChatService } from '../../../shared/services/firebase/chat.service';
import { ChatMessage } from '../../../shared/models/chat-message.model';
import { ChatDialogComponent } from './dialog/chatdialog/chatdialog.component';

interface ConversationView {
  userData: User;
  name: string;
  image: string;
  preview: string;
  time: string;
}

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.scss'],
})
export class ChatComponent implements OnInit, OnDestroy {
  conversations: ConversationView[] = [];
  currentUserId: string | null = null;
  private hostUrl = 'http://localhost:3000';
  private subs: Subscription[] = [];

  constructor(
    private dialog: MatDialog,
    private userService: UserService,
    private auth: AuthService,
    private chatService: ChatService
  ) {}

  ngOnInit(): void {
    // 1) figure out who I am
    this.currentUserId = this.auth.getUserId()?.toString() ?? null;
    if (!this.currentUserId) {
      return;
    }

    // 2) load all other users once
    const usersSub = this.userService
      .getUsers()
      .pipe(take(1))
      .subscribe((allUsers: User[]) => {
        // filter out myself
        const others = allUsers.filter(
          (u) => u.id.toString() !== this.currentUserId
        );

        // initialize the conversations array
        this.conversations = others.map((u) => ({
          userData: u,
          name: u.name,
          image:
            u.photos && u.photos.length
              ? `${this.hostUrl}${u.photos[0]}`
              : 'assets/images/default-profile.png',
          preview: 'No messages yet',
          time: '',
        }));

        // for each conversation, subscribe to the full chat stream
        this.conversations.forEach((conv) => {
          const msgsSub = this.chatService
            .getMessages(this.currentUserId!, conv.userData.id.toString())
            .subscribe((msgs: ChatMessage[]) => {
              if (msgs && msgs.length) {
                const last = msgs[msgs.length - 1];
                conv.preview = last.message;
                conv.time = new Date(last.timestamp).toLocaleTimeString();
              } else {
                conv.preview = 'No messages yet';
                conv.time = '';
              }
            });
          this.subs.push(msgsSub);
        });
      });

    this.subs.push(usersSub);
  }

  openChat(conv: ConversationView) {
    this.dialog.open(ChatDialogComponent, {
      data: conv.userData,
      panelClass: 'chat-popup-dialog',
    });
  }

  ngOnDestroy(): void {
    this.subs.forEach((s) => s.unsubscribe());
  }
}
